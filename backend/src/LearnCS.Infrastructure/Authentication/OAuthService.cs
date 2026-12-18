using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using LearnCS.Application.Common;
using LearnCS.Application.Contracts.Authentication;
using LearnCS.Application.Contracts.Persistence;
using LearnCS.Application.Features.Auth.DTOs;
using LearnCS.Application.Features.Auth.Services;
using LearnCS.Domain.Identity;
using LearnCS.Infrastructure.Persistence;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Options;

namespace LearnCS.Infrastructure.Authentication;

internal sealed record ExternalOAuthProfile(
    string Provider,
    string ExternalSubjectId,
    string Email,
    bool EmailVerified,
    string DisplayName,
    string? PreferredUsername,
    string? AvatarUrl
);

internal sealed partial class OAuthService(
    AppDbContext db,
    IUserRepository userRepository,
    IUserProfileRepository userProfileRepository,
    IUnitOfWork unitOfWork,
    IPasswordHasher passwordHasher,
    IJwtTokenGenerator jwtTokenGenerator,
    IOptions<JwtOptions> jwtOptions,
    IConfiguration configuration) : IOAuthService
{
    public const string RuntimeSettingKey = "auth.oauth.config";
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromSeconds(20) };

    private sealed class StoredProviderConfig
    {
        public bool Enabled { get; set; } = true;
        public string ClientId { get; set; } = string.Empty;
        public string? ClientSecret { get; set; }
    }

    private sealed class StoredOAuthConfig
    {
        public StoredProviderConfig? Google { get; set; }
        public StoredProviderConfig? GitHub { get; set; }
    }

    private sealed record EffectiveProviderSpec(
        string Provider,
        string DisplayName,
        bool Enabled,
        string ClientId,
        string ClientSecret,
        string Source,
        string SuggestedCallbackPath
    )
    {
        public bool IsConfigured => !string.IsNullOrWhiteSpace(ClientId) && !string.IsNullOrWhiteSpace(ClientSecret);
        public bool IsUsable => Enabled && IsConfigured;
    }

    private sealed record OAuthStatePayload(
        string P,
        string R,
        string T,
        string N,
        long E
    );

    public async Task<IReadOnlyList<OAuthProviderPublicDto>> GetPublicProvidersAsync(CancellationToken cancellationToken = default)
    {
        var (google, gitHub, _) = await LoadEffectiveConfigsAsync(cancellationToken);
        return
        [
            new OAuthProviderPublicDto(google.Provider, google.DisplayName, google.IsUsable, google.IsConfigured, google.Source),
            new OAuthProviderPublicDto(gitHub.Provider, gitHub.DisplayName, gitHub.IsUsable, gitHub.IsConfigured, gitHub.Source)
        ];
    }

    public async Task<Result<OAuthAuthorizationUrlDto>> BuildAuthorizationUrlAsync(
        string provider,
        string redirectUri,
        string? returnUrl = null,
        CancellationToken cancellationToken = default)
    {
        var normalizedProvider = NormalizeProvider(provider);
        if (normalizedProvider == null)
        {
            return Result<OAuthAuthorizationUrlDto>.Failure(
                "Unsupported OAuth provider. Supported providers are 'google' and 'github'.",
                "INVALID_INPUT");
        }

        if (!TryValidateRedirectUri(redirectUri, out var cleanRedirectUri))
        {
            return Result<OAuthAuthorizationUrlDto>.Failure(
                "A valid http or https callback redirect URI is required.",
                "INVALID_INPUT");
        }

        var (google, gitHub, _) = await LoadEffectiveConfigsAsync(cancellationToken);
        var spec = normalizedProvider == "google" ? google : gitHub;

        if (!spec.IsConfigured)
        {
            return Result<OAuthAuthorizationUrlDto>.Failure(
                $"{spec.DisplayName} Sign-In is not configured yet. Administrators can configure it in Admin Portal -> Integrations.",
                "OAUTH_NOT_CONFIGURED");
        }

        if (!spec.Enabled)
        {
            return Result<OAuthAuthorizationUrlDto>.Failure(
                $"{spec.DisplayName} Sign-In is currently disabled by an administrator.",
                "OAUTH_DISABLED");
        }

        var safeReturnUrl = NormalizeSafeReturnUrl(returnUrl);
        var state = CreateSignedStateToken(
            normalizedProvider,
            cleanRedirectUri,
            safeReturnUrl,
            GetSigningKey(),
            DateTimeOffset.UtcNow);

        var url = normalizedProvider == "google"
            ? BuildGoogleAuthorizeUrl(spec.ClientId, cleanRedirectUri, state)
            : BuildGitHubAuthorizeUrl(spec.ClientId, cleanRedirectUri, state);

        return Result<OAuthAuthorizationUrlDto>.Success(new OAuthAuthorizationUrlDto(
            normalizedProvider,
            url,
            cleanRedirectUri));
    }

    public async Task<Result<OAuthLoginResultDto>> ExchangeCodeAndSignInAsync(
        string provider,
        OAuthCallbackRequest request,
        CancellationToken cancellationToken = default)
    {
        var normalizedProvider = NormalizeProvider(provider);
        if (normalizedProvider == null)
        {
            return Result<OAuthLoginResultDto>.Failure("Unsupported OAuth provider.", "INVALID_INPUT");
        }

        if (string.IsNullOrWhiteSpace(request.Code) || string.IsNullOrWhiteSpace(request.State))
        {
            return Result<OAuthLoginResultDto>.Failure("Authorization code and state are required.", "INVALID_INPUT");
        }

        if (!TryVerifySignedStateToken(
                request.State,
                normalizedProvider,
                GetSigningKey(),
                DateTimeOffset.UtcNow,
                out var stateRedirectUri,
                out var returnUrl))
        {
            return Result<OAuthLoginResultDto>.Failure(
                "Invalid or expired OAuth state token. Please try signing in again.",
                "INVALID_OAUTH_STATE");
        }

        var redirectUri = !string.IsNullOrWhiteSpace(request.RedirectUri)
            ? request.RedirectUri.Trim()
            : stateRedirectUri;

        if (!string.Equals(redirectUri, stateRedirectUri, StringComparison.Ordinal))
        {
            return Result<OAuthLoginResultDto>.Failure(
                "OAuth callback redirect URI mismatch.",
                "INVALID_OAUTH_STATE");
        }

        var (google, gitHub, _) = await LoadEffectiveConfigsAsync(cancellationToken);
        var spec = normalizedProvider == "google" ? google : gitHub;
        if (!spec.IsUsable)
        {
            return Result<OAuthLoginResultDto>.Failure(
                $"{spec.DisplayName} Sign-In is disabled or missing credentials.",
                "OAUTH_NOT_CONFIGURED");
        }

        ExternalOAuthProfile? externalProfile;
        try
        {
            externalProfile = normalizedProvider == "google"
                ? await FetchGoogleProfileAsync(spec, request.Code.Trim(), redirectUri, cancellationToken)
                : await FetchGitHubProfileAsync(spec, request.Code.Trim(), redirectUri, cancellationToken);
        }
        catch (Exception ex)
        {
            return Result<OAuthLoginResultDto>.Failure(
                $"{spec.DisplayName} verification failed: {ex.Message}",
                "OAUTH_EXCHANGE_FAILED");
        }

        if (externalProfile == null || string.IsNullOrWhiteSpace(externalProfile.Email))
        {
            return Result<OAuthLoginResultDto>.Failure(
                $"{spec.DisplayName} did not return a verified email address.",
                "OAUTH_EMAIL_REQUIRED");
        }

        if (!externalProfile.EmailVerified)
        {
            return Result<OAuthLoginResultDto>.Failure(
                $"Your {spec.DisplayName} email address must be verified before signing in.",
                "OAUTH_EMAIL_UNVERIFIED");
        }

        return await CompleteSignInWithExternalProfileAsync(externalProfile, returnUrl, cancellationToken);
    }

    internal async Task<Result<OAuthLoginResultDto>> CompleteSignInWithExternalProfileAsync(
        ExternalOAuthProfile profile,
        string returnUrl,
        CancellationToken cancellationToken = default)
    {
        var normalizedEmail = profile.Email.Trim().ToLowerInvariant();
        var existingUser = await userRepository.FindByEmailAsync(normalizedEmail, cancellationToken);
        var isNewUser = existingUser == null;

        User user;
        IReadOnlyList<string> roles;

        if (existingUser == null)
        {
            var username = await GenerateUniqueUsernameAsync(
                profile.PreferredUsername ?? normalizedEmail.Split('@')[0],
                cancellationToken);

            var unguessablePassword = $"{Guid.NewGuid():N}!OAuth#{Guid.NewGuid():N}";
            user = User.Create(username, normalizedEmail, passwordHasher.HashPassword(unguessablePassword));
            user.VerifyEmail();
            user.RecordLogin();
            userRepository.Add(user);

            var (firstName, lastName) = SplitDisplayName(profile.DisplayName, username);
            var userProfile = UserProfile.Create(user.Id, firstName, lastName);
            userProfile.Update(
                firstName,
                lastName,
                string.IsNullOrWhiteSpace(profile.DisplayName) ? username : profile.DisplayName.Trim(),
                bio: null,
                country: null,
                city: null,
                timezone: null,
                website: null,
                dob: null);

            if (!string.IsNullOrWhiteSpace(profile.AvatarUrl))
            {
                userProfile.SetAvatar(profile.AvatarUrl);
            }

            userProfileRepository.Add(userProfile);
            userProfileRepository.Add(UserSettings.CreateDefaults(user.Id));

            var defaultRole = await userRepository.FindRoleByNameAsync("User", cancellationToken);
            if (defaultRole == null)
            {
                defaultRole = Role.Create("User", "Standard learner account", isSystemRole: true);
                userRepository.AddRole(defaultRole);
            }

            userRepository.AddUserRole(UserRole.Create(user.Id, defaultRole.Id));
            roles = [defaultRole.Name];
        }
        else
        {
            if (existingUser.AccountStatus == AccountStatus.Suspended)
            {
                return Result<OAuthLoginResultDto>.Failure(
                    "Your account is suspended. Contact platform support.",
                    "USER_INACTIVE");
            }

            var userWithRoles = await userRepository.FindByIdWithRolesAsync(existingUser.Id, cancellationToken);

            if (!existingUser.EmailVerified)
            {
                existingUser.VerifyEmail();
            }

            existingUser.RecordLogin();
            userRepository.Update(existingUser);

            roles = (userWithRoles?.UserRoles ?? [])
                .Select(ur => ur.Role?.Name ?? "User")
                .Where(r => !string.IsNullOrWhiteSpace(r))
                .Distinct()
                .ToList();

            if (roles.Count == 0)
            {
                roles = ["User"];
            }

            var existingProfile = await userProfileRepository.GetByUserIdAsync(
                existingUser.Id,
                trackForUpdate: true,
                cancellationToken);

            if (existingProfile == null)
            {
                var (firstName, lastName) = SplitDisplayName(profile.DisplayName, existingUser.Username);
                var created = UserProfile.Create(existingUser.Id, firstName, lastName);
                created.Update(firstName, lastName, profile.DisplayName, null, null, null, null, null, null);
                if (!string.IsNullOrWhiteSpace(profile.AvatarUrl))
                    created.SetAvatar(profile.AvatarUrl);
                userProfileRepository.Add(created);
            }
            else if (string.IsNullOrWhiteSpace(existingProfile.AvatarUrl) && !string.IsNullOrWhiteSpace(profile.AvatarUrl))
            {
                existingProfile.SetAvatar(profile.AvatarUrl);
            }

            var existingSettings = await userProfileRepository.GetSettingsByUserIdAsync(existingUser.Id, cancellationToken);
            if (existingSettings == null)
            {
                userProfileRepository.Add(UserSettings.CreateDefaults(existingUser.Id));
            }

            user = existingUser;
        }

        var jwtResult = jwtTokenGenerator.GenerateAccessToken(user, roles);
        var refreshResult = jwtTokenGenerator.GenerateRefreshToken();

        userRepository.AddRefreshToken(RefreshToken.Create(
            user.Id,
            refreshResult.TokenHash,
            refreshResult.ExpiresAt));

        await unitOfWork.SaveChangesAsync(cancellationToken);

        var loadedProfile = await userProfileRepository.GetByUserIdAsync(user.Id, trackForUpdate: false, cancellationToken);
        var effectiveDisplayName = !string.IsNullOrWhiteSpace(loadedProfile?.DisplayName)
            ? loadedProfile!.DisplayName
            : (!string.IsNullOrWhiteSpace(profile.DisplayName) ? profile.DisplayName.Trim() : user.Username);

        var authResponse = new AuthResponse(
            jwtResult.AccessToken,
            jwtResult.ExpiresAt,
            refreshResult.RawToken,
            new UserDto(
                user.Id,
                user.Username,
                user.Email,
                user.AccountStatus.ToString(),
                user.EmailVerified,
                roles,
                effectiveDisplayName));

        return Result<OAuthLoginResultDto>.Success(new OAuthLoginResultDto(
            authResponse,
            NormalizeSafeReturnUrl(returnUrl),
            profile.Provider,
            isNewUser));
    }

    public async Task<OAuthAdminConfigDto> GetAdminConfigAsync(CancellationToken cancellationToken = default)
    {
        var (google, gitHub, updatedAt) = await LoadEffectiveConfigsAsync(cancellationToken);
        return new OAuthAdminConfigDto(
            ToAdminStatusDto(google),
            ToAdminStatusDto(gitHub),
            updatedAt);
    }

    public async Task<OAuthAdminConfigDto> UpdateAdminConfigAsync(
        UpdateOAuthAdminConfigRequest request,
        Guid actorUserId,
        CancellationToken cancellationToken = default)
    {
        var (current, _) = await PlatformSettingStore.GetAsync<StoredOAuthConfig>(db, RuntimeSettingKey, cancellationToken);
        current ??= new StoredOAuthConfig();

        if (request.Google != null)
        {
            current.Google = MergeUpdatedProvider(current.Google, request.Google);
        }

        if (request.GitHub != null)
        {
            current.GitHub = MergeUpdatedProvider(current.GitHub, request.GitHub);
        }

        await PlatformSettingStore.UpsertAsync(db, RuntimeSettingKey, current, actorUserId, cancellationToken);
        return await GetAdminConfigAsync(cancellationToken);
    }

    private static StoredProviderConfig MergeUpdatedProvider(
        StoredProviderConfig? existing,
        UpdateOAuthProviderRequest patch)
    {
        existing ??= new StoredProviderConfig();

        var clientId = patch.ClientId != null
            ? patch.ClientId.Trim()
            : existing.ClientId;

        string? clientSecret;
        if (patch.ClearClientSecret)
        {
            clientSecret = null;
        }
        else if (!string.IsNullOrWhiteSpace(patch.ClientSecret))
        {
            clientSecret = patch.ClientSecret.Trim();
        }
        else
        {
            clientSecret = existing.ClientSecret;
        }

        return new StoredProviderConfig
        {
            Enabled = patch.Enabled,
            ClientId = clientId,
            ClientSecret = clientSecret
        };
    }

    private async Task<(EffectiveProviderSpec Google, EffectiveProviderSpec GitHub, DateTime? UpdatedAt)> LoadEffectiveConfigsAsync(
        CancellationToken cancellationToken)
    {
        var (stored, updatedAt) = await PlatformSettingStore.GetAsync<StoredOAuthConfig>(db, RuntimeSettingKey, cancellationToken);

        var google = BuildEffectiveSpec(
            provider: "google",
            displayName: "Google",
            callbackPath: "/oauth/callback/google",
            stored: stored?.Google,
            configPrefix: "OAuth:Google");

        var gitHub = BuildEffectiveSpec(
            provider: "github",
            displayName: "GitHub",
            callbackPath: "/oauth/callback/github",
            stored: stored?.GitHub,
            configPrefix: "OAuth:GitHub");

        return (google, gitHub, updatedAt);
    }

    private EffectiveProviderSpec BuildEffectiveSpec(
        string provider,
        string displayName,
        string callbackPath,
        StoredProviderConfig? stored,
        string configPrefix)
    {
        var cfgClientId = configuration[$"{configPrefix}:ClientId"] ?? string.Empty;
        var cfgClientSecret = configuration[$"{configPrefix}:ClientSecret"] ?? string.Empty;
        var hasDbOverride = stored != null && (!string.IsNullOrWhiteSpace(stored.ClientId) || !string.IsNullOrWhiteSpace(stored.ClientSecret));

        var clientId = !string.IsNullOrWhiteSpace(stored?.ClientId) ? stored!.ClientId.Trim() : cfgClientId.Trim();
        var clientSecret = !string.IsNullOrWhiteSpace(stored?.ClientSecret) ? stored!.ClientSecret.Trim() : cfgClientSecret.Trim();
        var enabled = stored?.Enabled ?? (!string.IsNullOrWhiteSpace(cfgClientId) && !string.IsNullOrWhiteSpace(cfgClientSecret));

        var source = hasDbOverride
            ? "database"
            : (!string.IsNullOrWhiteSpace(cfgClientId) ? "appsettings" : "none");

        return new EffectiveProviderSpec(
            provider,
            displayName,
            enabled,
            clientId,
            clientSecret,
            source,
            callbackPath);
    }

    private static OAuthProviderAdminStatusDto ToAdminStatusDto(EffectiveProviderSpec spec)
        => new(
            spec.Provider,
            spec.DisplayName,
            spec.Enabled,
            spec.ClientId,
            !string.IsNullOrWhiteSpace(spec.ClientSecret),
            PlatformSettingStore.MaskSecret(spec.ClientSecret),
            spec.Source,
            spec.SuggestedCallbackPath);

    private static string BuildGoogleAuthorizeUrl(string clientId, string redirectUri, string state)
    {
        var query = new Dictionary<string, string>
        {
            ["client_id"] = clientId,
            ["redirect_uri"] = redirectUri,
            ["response_type"] = "code",
            ["scope"] = "openid email profile",
            ["state"] = state,
            ["access_type"] = "offline",
            ["prompt"] = "select_account"
        };
        return "https://accounts.google.com/o/oauth2/v2/auth?" + ToQueryString(query);
    }

    private static string BuildGitHubAuthorizeUrl(string clientId, string redirectUri, string state)
    {
        var query = new Dictionary<string, string>
        {
            ["client_id"] = clientId,
            ["redirect_uri"] = redirectUri,
            ["scope"] = "read:user user:email",
            ["state"] = state
        };
        return "https://github.com/login/oauth/authorize?" + ToQueryString(query);
    }

    private async Task<ExternalOAuthProfile> FetchGoogleProfileAsync(
        EffectiveProviderSpec spec,
        string code,
        string redirectUri,
        CancellationToken cancellationToken)
    {
        using var tokenContent = new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["code"] = code,
            ["client_id"] = spec.ClientId,
            ["client_secret"] = spec.ClientSecret,
            ["redirect_uri"] = redirectUri,
            ["grant_type"] = "authorization_code"
        });

        using var tokenRes = await Http.PostAsync("https://oauth2.googleapis.com/token", tokenContent, cancellationToken);
        var tokenBody = await tokenRes.Content.ReadAsStringAsync(cancellationToken);
        if (!tokenRes.IsSuccessStatusCode)
        {
            throw new InvalidOperationException($"Google token exchange returned HTTP {(int)tokenRes.StatusCode}.");
        }

        using var tokenDoc = JsonDocument.Parse(tokenBody);
        if (!tokenDoc.RootElement.TryGetProperty("access_token", out var tokenEl) || string.IsNullOrWhiteSpace(tokenEl.GetString()))
        {
            throw new InvalidOperationException("Google did not return an access token.");
        }

        var accessToken = tokenEl.GetString()!;
        using var userReq = new HttpRequestMessage(HttpMethod.Get, "https://openidconnect.googleapis.com/v1/userinfo");
        userReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);

        using var userRes = await Http.SendAsync(userReq, cancellationToken);
        var userBody = await userRes.Content.ReadAsStringAsync(cancellationToken);
        if (!userRes.IsSuccessStatusCode)
        {
            throw new InvalidOperationException($"Google userinfo returned HTTP {(int)userRes.StatusCode}.");
        }

        using var userDoc = JsonDocument.Parse(userBody);
        var root = userDoc.RootElement;
        var sub = root.TryGetProperty("sub", out var subEl) ? subEl.GetString() ?? string.Empty : string.Empty;
        var email = root.TryGetProperty("email", out var emailEl) ? emailEl.GetString() ?? string.Empty : string.Empty;
        var emailVerified = root.TryGetProperty("email_verified", out var verEl) && verEl.ValueKind == JsonValueKind.True;
        var name = root.TryGetProperty("name", out var nameEl) ? nameEl.GetString() ?? string.Empty : string.Empty;
        var picture = root.TryGetProperty("picture", out var picEl) ? picEl.GetString() : null;

        return new ExternalOAuthProfile(
            "google",
            sub,
            email,
            emailVerified,
            string.IsNullOrWhiteSpace(name) ? email.Split('@')[0] : name,
            email.Split('@')[0],
            picture);
    }

    private async Task<ExternalOAuthProfile> FetchGitHubProfileAsync(
        EffectiveProviderSpec spec,
        string code,
        string redirectUri,
        CancellationToken cancellationToken)
    {
        using var tokenReq = new HttpRequestMessage(HttpMethod.Post, "https://github.com/login/oauth/access_token")
        {
            Content = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["client_id"] = spec.ClientId,
                ["client_secret"] = spec.ClientSecret,
                ["code"] = code,
                ["redirect_uri"] = redirectUri
            })
        };
        tokenReq.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        using var tokenRes = await Http.SendAsync(tokenReq, cancellationToken);
        var tokenBody = await tokenRes.Content.ReadAsStringAsync(cancellationToken);
        if (!tokenRes.IsSuccessStatusCode)
        {
            throw new InvalidOperationException($"GitHub token exchange returned HTTP {(int)tokenRes.StatusCode}.");
        }

        using var tokenDoc = JsonDocument.Parse(tokenBody);
        if (tokenDoc.RootElement.TryGetProperty("error_description", out var errEl))
        {
            throw new InvalidOperationException(errEl.GetString() ?? "GitHub OAuth error.");
        }

        if (!tokenDoc.RootElement.TryGetProperty("access_token", out var accessEl) || string.IsNullOrWhiteSpace(accessEl.GetString()))
        {
            throw new InvalidOperationException("GitHub did not return an access token.");
        }

        var accessToken = accessEl.GetString()!;

        using var userReq = new HttpRequestMessage(HttpMethod.Get, "https://api.github.com/user");
        userReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
        userReq.Headers.UserAgent.ParseAdd("LearnCS-OAuth/1.0");
        userReq.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        using var userRes = await Http.SendAsync(userReq, cancellationToken);
        var userBody = await userRes.Content.ReadAsStringAsync(cancellationToken);
        if (!userRes.IsSuccessStatusCode)
        {
            throw new InvalidOperationException($"GitHub user lookup returned HTTP {(int)userRes.StatusCode}.");
        }

        using var userDoc = JsonDocument.Parse(userBody);
        var uRoot = userDoc.RootElement;
        var ghId = uRoot.TryGetProperty("id", out var idEl) ? idEl.ToString() : string.Empty;
        var login = uRoot.TryGetProperty("login", out var loginEl) ? loginEl.GetString() ?? string.Empty : string.Empty;
        var name = uRoot.TryGetProperty("name", out var nameEl) ? nameEl.GetString() : null;
        var avatarUrl = uRoot.TryGetProperty("avatar_url", out var avEl) ? avEl.GetString() : null;
        var publicEmail = uRoot.TryGetProperty("email", out var emEl) ? emEl.GetString() : null;

        // Always query /user/emails so we know exact verification status from GitHub
        using var emailsReq = new HttpRequestMessage(HttpMethod.Get, "https://api.github.com/user/emails");
        emailsReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
        emailsReq.Headers.UserAgent.ParseAdd("LearnCS-OAuth/1.0");
        emailsReq.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        string resolvedEmail = string.Empty;
        var emailVerified = false;

        using var emailsRes = await Http.SendAsync(emailsReq, cancellationToken);
        if (emailsRes.IsSuccessStatusCode)
        {
            var emailsBody = await emailsRes.Content.ReadAsStringAsync(cancellationToken);
            using var emailsDoc = JsonDocument.Parse(emailsBody);
            if (emailsDoc.RootElement.ValueKind == JsonValueKind.Array)
            {
                string? fallbackVerified = null;
                foreach (var item in emailsDoc.RootElement.EnumerateArray())
                {
                    var address = item.TryGetProperty("email", out var aEl) ? aEl.GetString() : null;
                    var verified = item.TryGetProperty("verified", out var vEl) && vEl.ValueKind == JsonValueKind.True;
                    var primary = item.TryGetProperty("primary", out var pEl) && pEl.ValueKind == JsonValueKind.True;
                    if (!verified || string.IsNullOrWhiteSpace(address)) continue;
                    if (primary)
                    {
                        resolvedEmail = address;
                        emailVerified = true;
                        break;
                    }
                    fallbackVerified ??= address;
                }

                if (string.IsNullOrWhiteSpace(resolvedEmail) && !string.IsNullOrWhiteSpace(fallbackVerified))
                {
                    resolvedEmail = fallbackVerified;
                    emailVerified = true;
                }
            }
        }
        else if (!string.IsNullOrWhiteSpace(publicEmail))
        {
            resolvedEmail = publicEmail;
            emailVerified = false;
        }

        return new ExternalOAuthProfile(
            "github",
            ghId,
            resolvedEmail,
            emailVerified,
            string.IsNullOrWhiteSpace(name) ? login : name!,
            login,
            avatarUrl);
    }

    private async Task<string> GenerateUniqueUsernameAsync(string rawBase, CancellationToken cancellationToken)
    {
        var cleaned = UsernameSanitizerRegex().Replace(rawBase.Trim().ToLowerInvariant(), "_").Trim('_');
        if (cleaned.Length < 3)
            cleaned = $"learner_{cleaned}";
        if (cleaned.Length > 20)
            cleaned = cleaned[..20];

        if (!await userRepository.ExistsByUsernameAsync(cleaned, cancellationToken))
            return cleaned;

        for (var i = 0; i < 10; i++)
        {
            var suffix = RandomNumberGenerator.GetInt32(100, 9999);
            var candidate = $"{cleaned}_{suffix}";
            if (candidate.Length > 28) candidate = candidate[..28];
            if (!await userRepository.ExistsByUsernameAsync(candidate, cancellationToken))
                return candidate;
        }

        return $"user_{Guid.NewGuid().ToString("N")[..8]}";
    }

    internal string GetSigningKey()
    {
        var secret = jwtOptions.Value.SecretKey;
        return string.IsNullOrWhiteSpace(secret)
            ? configuration["Jwt:SecretKey"] ?? "learncs_dev_fallback_signing_key_32chars!"
            : secret;
    }

    internal static string CreateSignedStateToken(
        string provider,
        string redirectUri,
        string returnUrl,
        string signingKey,
        DateTimeOffset nowUtc)
    {
        var payload = new OAuthStatePayload(
            provider.Trim().ToLowerInvariant(),
            redirectUri,
            NormalizeSafeReturnUrl(returnUrl),
            Guid.NewGuid().ToString("N")[..12],
            nowUtc.AddMinutes(10).ToUnixTimeSeconds());

        var payloadBytes = Encoding.UTF8.GetBytes(JsonSerializer.Serialize(payload));
        var payloadB64 = Base64UrlEncode(payloadBytes);
        var sigBytes = ComputeHmacSha256(Encoding.UTF8.GetBytes(payloadB64), signingKey);
        return $"{payloadB64}.{Base64UrlEncode(sigBytes)}";
    }

    internal static bool TryVerifySignedStateToken(
        string stateToken,
        string expectedProvider,
        string signingKey,
        DateTimeOffset nowUtc,
        out string redirectUri,
        out string returnUrl)
    {
        redirectUri = string.Empty;
        returnUrl = "/dashboard";

        if (string.IsNullOrWhiteSpace(stateToken)) return false;
        var parts = stateToken.Split('.');
        if (parts.Length != 2) return false;

        try
        {
            var expectedSig = ComputeHmacSha256(Encoding.UTF8.GetBytes(parts[0]), signingKey);
            var actualSig = Base64UrlDecode(parts[1]);
            if (!CryptographicOperations.FixedTimeEquals(expectedSig, actualSig))
                return false;

            var json = Encoding.UTF8.GetString(Base64UrlDecode(parts[0]));
            var payload = JsonSerializer.Deserialize<OAuthStatePayload>(json);
            if (payload == null) return false;

            if (!string.Equals(payload.P, expectedProvider.Trim().ToLowerInvariant(), StringComparison.OrdinalIgnoreCase))
                return false;

            if (payload.E < nowUtc.ToUnixTimeSeconds())
                return false;

            if (!TryValidateRedirectUri(payload.R, out var cleanRedirect))
                return false;

            redirectUri = cleanRedirect;
            returnUrl = NormalizeSafeReturnUrl(payload.T);
            return true;
        }
        catch
        {
            return false;
        }
    }

    internal static bool TryValidateRedirectUri(string? redirectUri, out string cleanRedirectUri)
    {
        cleanRedirectUri = string.Empty;
        if (string.IsNullOrWhiteSpace(redirectUri)) return false;
        if (!Uri.TryCreate(redirectUri.Trim(), UriKind.Absolute, out var uri)) return false;
        if (uri.Scheme is not ("http" or "https")) return false;
        if (!string.IsNullOrEmpty(uri.Fragment)) return false;

        cleanRedirectUri = uri.ToString();
        return true;
    }

    internal static string NormalizeSafeReturnUrl(string? returnUrl)
    {
        if (string.IsNullOrWhiteSpace(returnUrl)) return "/dashboard";
        var trimmed = returnUrl.Trim();
        if (!trimmed.StartsWith('/') || trimmed.StartsWith("//", StringComparison.Ordinal) || trimmed.StartsWith("/\\", StringComparison.Ordinal))
            return "/dashboard";
        return trimmed;
    }

    internal static string? NormalizeProvider(string? provider)
        => provider?.Trim().ToLowerInvariant() switch
        {
            "google" => "google",
            "github" => "github",
            _ => null
        };

    private static (string FirstName, string LastName) SplitDisplayName(string? displayName, string fallback)
    {
        var raw = string.IsNullOrWhiteSpace(displayName) ? fallback : displayName.Trim();
        var parts = raw.Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        if (parts.Length == 0) return ("Learner", string.Empty);
        if (parts.Length == 1) return (parts[0], string.Empty);
        return (parts[0], string.Join(' ', parts.Skip(1)));
    }

    private static string ToQueryString(Dictionary<string, string> items)
        => string.Join("&", items.Select(kv => $"{Uri.EscapeDataString(kv.Key)}={Uri.EscapeDataString(kv.Value)}"));

    private static byte[] ComputeHmacSha256(byte[] data, string secret)
    {
        using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(secret));
        return hmac.ComputeHash(data);
    }

    private static string Base64UrlEncode(byte[] bytes)
        => Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');

    private static byte[] Base64UrlDecode(string input)
    {
        var padded = input.Replace('-', '+').Replace('_', '/');
        switch (padded.Length % 4)
        {
            case 2: padded += "=="; break;
            case 3: padded += "="; break;
        }
        return Convert.FromBase64String(padded);
    }

    [GeneratedRegex("[^a-z0-9_]+")]
    private static partial Regex UsernameSanitizerRegex();
}

using LearnCS.Application.Features.Auth.DTOs;
using LearnCS.Domain.Identity;
using LearnCS.Infrastructure.Authentication;
using LearnCS.Infrastructure.Persistence;
using LearnCS.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Options;
using Xunit;

namespace LearnCS.Application.Tests.Features.Auth;

public class OAuthServiceTests : IDisposable
{
    private const string SigningKey = "LearnCS-Test-Signing-Key-2026-Minimum-32-Chars!!";
    private readonly AppDbContext _db;
    private readonly OAuthService _sut;

    public OAuthServiceTests()
    {
        var dbOpts = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase($"OAuthTests_{Guid.NewGuid()}")
            .Options;
        _db = new AppDbContext(dbOpts);

        var jwtOpts = Options.Create(new JwtOptions
        {
            SecretKey = SigningKey,
            Issuer = "learncs-api",
            Audience = "learncs-client",
            AccessTokenExpiryMinutes = 60,
            RefreshTokenExpiryDays = 30
        });

        var config = new ConfigurationBuilder().AddInMemoryCollection(new Dictionary<string, string?>
        {
            ["Jwt:SecretKey"] = SigningKey
        }).Build();

        _sut = new OAuthService(
            _db,
            new UserRepository(_db),
            new UserProfileRepository(_db),
            new UnitOfWork(_db),
            new PasswordHasher(),
            new JwtTokenGenerator(jwtOpts),
            jwtOpts,
            config);
    }

    public void Dispose() => _db.Dispose();

    [Fact]
    public void SignedStateToken_RoundTripAndTamperAndExpiryVerification()
    {
        var now = new DateTimeOffset(2026, 12, 18, 12, 0, 0, TimeSpan.Zero);
        var state = OAuthService.CreateSignedStateToken(
            "google",
            "http://localhost:3000/oauth/callback/google",
            "/roadmap?focus=algo",
            SigningKey,
            now);

        Assert.True(OAuthService.TryVerifySignedStateToken(
            state, "google", SigningKey, now.AddMinutes(5), out var redirect, out var returnUrl));
        Assert.Equal("http://localhost:3000/oauth/callback/google", redirect);
        Assert.Equal("/roadmap?focus=algo", returnUrl);

        // Wrong provider rejected
        Assert.False(OAuthService.TryVerifySignedStateToken(
            state, "github", SigningKey, now.AddMinutes(1), out _, out _));

        // Expired token rejected
        Assert.False(OAuthService.TryVerifySignedStateToken(
            state, "google", SigningKey, now.AddMinutes(11), out _, out _));

        // Tampered payload/signature rejected
        var tampered = state[..^3] + "xyz";
        Assert.False(OAuthService.TryVerifySignedStateToken(
            tampered, "google", SigningKey, now.AddMinutes(1), out _, out _));
    }

    [Fact]
    public void NormalizeSafeReturnUrl_BlocksOpenRedirects()
    {
        Assert.Equal("/dashboard", OAuthService.NormalizeSafeReturnUrl("https://evil.com/phish"));
        Assert.Equal("/dashboard", OAuthService.NormalizeSafeReturnUrl("//evil.com/phish"));
        Assert.Equal("/dashboard", OAuthService.NormalizeSafeReturnUrl(null));
        Assert.Equal("/plans", OAuthService.NormalizeSafeReturnUrl("/plans"));
    }

    [Fact]
    public async Task AdminConfig_UpdatesMasksAndGeneratesAuthorizeUrls()
    {
        // Initially unconfigured -> BuildAuthorizationUrl fails cleanly
        var unconfiguredUrl = await _sut.BuildAuthorizationUrlAsync(
            "google",
            "http://localhost:3000/oauth/callback/google");
        Assert.False(unconfiguredUrl.IsSuccess);
        Assert.Equal("OAUTH_NOT_CONFIGURED", unconfiguredUrl.ErrorCode);

        var actorId = Guid.NewGuid();
        var saved = await _sut.UpdateAdminConfigAsync(
            new UpdateOAuthAdminConfigRequest(
                Google: new UpdateOAuthProviderRequest(true, "google-client-123", "GOCSPX-my-secret-value-9988"),
                GitHub: new UpdateOAuthProviderRequest(true, "gh-client-abc", "ghsec-super-secret-value-1122")
            ),
            actorId);

        Assert.True(saved.Google.Enabled);
        Assert.True(saved.Google.HasClientSecret);
        Assert.NotEqual("GOCSPX-my-secret-value-9988", saved.Google.ClientSecretMasked);
        Assert.Contains("9988", saved.Google.ClientSecretMasked);
        Assert.Equal("database", saved.Google.Source);

        // Partial update preserving secret when ClientSecret is omitted
        var patched = await _sut.UpdateAdminConfigAsync(
            new UpdateOAuthAdminConfigRequest(
                Google: new UpdateOAuthProviderRequest(true, "google-client-updated", null, ClearClientSecret: false),
                GitHub: null
            ),
            actorId);
        Assert.Equal("google-client-updated", patched.Google.ClientId);
        Assert.True(patched.Google.HasClientSecret);
        Assert.True(patched.GitHub.HasClientSecret);

        var authUrl = await _sut.BuildAuthorizationUrlAsync(
            "google",
            "http://localhost:3000/oauth/callback/google",
            "/ai");
        Assert.True(authUrl.IsSuccess);
        Assert.StartsWith("https://accounts.google.com/o/oauth2/v2/auth?", authUrl.Value!.AuthorizationUrl);
        Assert.Contains("google-client-updated", authUrl.Value.AuthorizationUrl);

        var ghUrl = await _sut.BuildAuthorizationUrlAsync(
            "github",
            "http://localhost:3000/oauth/callback/github");
        Assert.True(ghUrl.IsSuccess);
        Assert.StartsWith("https://github.com/login/oauth/authorize?", ghUrl.Value!.AuthorizationUrl);
        Assert.Contains("gh-client-abc", ghUrl.Value.AuthorizationUrl);
    }

    [Fact]
    public async Task CompleteSignInWithExternalProfile_CreatesNewUserAndLinksExistingAdmin()
    {
        // 1. Brand new GitHub user
        var newResult = await _sut.CompleteSignInWithExternalProfileAsync(
            new ExternalOAuthProfile(
                Provider: "github",
                ExternalSubjectId: "998877",
                Email: "Coder.Dev@Example.com",
                EmailVerified: true,
                DisplayName: "Coder Dev",
                PreferredUsername: "coderdev",
                AvatarUrl: "https://avatars.githubusercontent.com/u/998877"),
            "/ai");

        Assert.True(newResult.IsSuccess);
        Assert.True(newResult.Value!.IsNewUser);
        Assert.Equal("coder.dev@example.com", newResult.Value.Auth.User.Email);
        Assert.True(newResult.Value.Auth.User.EmailVerified);
        Assert.Contains("User", newResult.Value.Auth.User.Roles);
        Assert.False(string.IsNullOrWhiteSpace(newResult.Value.Auth.AccessToken));

        // 2. Existing Admin account matched by verified email preserves Admin role
        var adminUser = User.Create("platform_boss", "boss@learncs.dev", "hashed");
        var adminRole = Role.Create("Admin", "Platform Administrator", isSystemRole: true);
        _db.Roles.Add(adminRole);
        _db.Users.Add(adminUser);
        _db.UserRoles.Add(UserRole.Create(adminUser.Id, adminRole.Id));
        _db.UserProfiles.Add(UserProfile.Create(adminUser.Id, "Boss", "User"));
        await _db.SaveChangesAsync();
        _db.ChangeTracker.Clear();

        var linkedResult = await _sut.CompleteSignInWithExternalProfileAsync(
            new ExternalOAuthProfile(
                Provider: "google",
                ExternalSubjectId: "g-1001",
                Email: "boss@learncs.dev",
                EmailVerified: true,
                DisplayName: "Boss User",
                PreferredUsername: "boss",
                AvatarUrl: null),
            "/admin");

        Assert.True(linkedResult.IsSuccess);
        Assert.False(linkedResult.Value!.IsNewUser);
        Assert.Equal(adminUser.Id, linkedResult.Value.Auth.User.Id);
        Assert.Contains("Admin", linkedResult.Value.Auth.User.Roles);
        Assert.True(linkedResult.Value.Auth.User.EmailVerified);
        Assert.Equal("/admin", linkedResult.Value.ReturnUrl);
    }
}

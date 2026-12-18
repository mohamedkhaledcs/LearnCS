namespace LearnCS.Application.Features.Auth.DTOs;

public record OAuthProviderPublicDto(
    string Provider,
    string DisplayName,
    bool Enabled,
    bool IsConfigured,
    string Source
);

public record OAuthAuthorizationUrlDto(
    string Provider,
    string AuthorizationUrl,
    string RedirectUri
);

public record OAuthCallbackRequest(
    string Code,
    string State,
    string? RedirectUri = null
);

public record OAuthLoginResultDto(
    AuthResponse Auth,
    string ReturnUrl,
    string Provider,
    bool IsNewUser
);

public record OAuthProviderAdminStatusDto(
    string Provider,
    string DisplayName,
    bool Enabled,
    string ClientId,
    bool HasClientSecret,
    string? ClientSecretMasked,
    string Source,
    string SuggestedCallbackPath
);

public record OAuthAdminConfigDto(
    OAuthProviderAdminStatusDto Google,
    OAuthProviderAdminStatusDto GitHub,
    DateTime? UpdatedAtUtc
);

public record UpdateOAuthProviderRequest(
    bool Enabled,
    string? ClientId,
    string? ClientSecret,
    bool ClearClientSecret = false
);

public record UpdateOAuthAdminConfigRequest(
    UpdateOAuthProviderRequest? Google,
    UpdateOAuthProviderRequest? GitHub
);

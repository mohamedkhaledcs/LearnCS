using System.Security.Claims;
using System.Text;
using System.Text.Json;
using LearnCS.API.Controllers;
using LearnCS.Application.Contracts.AI;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Application.Features.Auth.DTOs;
using LearnCS.Domain.Curriculum;
using LearnCS.Infrastructure.AI;
using LearnCS.Infrastructure.Authentication;
using LearnCS.Infrastructure.Persistence;
using LearnCS.Infrastructure.Repositories;
using LearnCS.Infrastructure.Subscriptions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Xunit;

namespace LearnCS.Application.Tests.Controllers;

public class AdminAiAndIntegrationsControllerTests : IDisposable
{
    private readonly ServiceProvider _sp;
    private readonly AppDbContext _db;
    private readonly AdminAiController _adminAi;
    private readonly AdminIntegrationsController _adminIntegrations;

    public AdminAiAndIntegrationsControllerTests()
    {
        var dbName = $"AdminAiIntegrationsTests_{Guid.NewGuid()}";
        var services = new ServiceCollection();
        services.AddDbContext<AppDbContext>(opt => opt.UseInMemoryDatabase(dbName));
        _sp = services.BuildServiceProvider();
        _db = _sp.GetRequiredService<AppDbContext>();

        SeedCurriculumForSft(_db);

        var scopeFactory = _sp.GetRequiredService<IServiceScopeFactory>();
        var aiOpts = Options.Create(new AiOptions { EnableGuidedFallback = true });
        var stateService = new AiPipelineStateService(scopeFactory, aiOpts);
        var knowledge = new CurriculumKnowledgeService(_db);
        var llmProvider = new ConfigurableLlmProvider(stateService, knowledge);
        var modelStudio = new LocalModelStudioService(_db);

        _adminAi = new AdminAiController(llmProvider, _db, modelStudio, modelStudio);

        var jwtOpts = Options.Create(new JwtOptions
        {
            SecretKey = "LearnCS-Admin-Test-Jwt-Signing-Key-32-Chars!",
            Issuer = "learncs-api",
            Audience = "learncs-client"
        });
        var config = new ConfigurationBuilder().AddInMemoryCollection(new Dictionary<string, string?>()).Build();

        var oauthService = new OAuthService(
            _db,
            new UserRepository(_db),
            new UserProfileRepository(_db),
            new UnitOfWork(_db),
            new PasswordHasher(),
            new JwtTokenGenerator(jwtOpts),
            jwtOpts,
            config);
        var billingService = new BillingGatewayService(_db, config);

        _adminIntegrations = new AdminIntegrationsController(oauthService, billingService);

        var adminUserId = Guid.NewGuid();
        SetAdminUser(_adminAi, adminUserId);
        SetAdminUser(_adminIntegrations, adminUserId);
    }

    public void Dispose()
    {
        _db.Dispose();
        _sp.Dispose();
    }

    private static void SetAdminUser(ControllerBase controller, Guid userId)
    {
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, userId.ToString()),
            new(ClaimTypes.Role, "SuperAdmin"),
            new(ClaimTypes.Role, "Admin")
        };
        controller.ControllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext
            {
                User = new ClaimsPrincipal(new ClaimsIdentity(claims, "Test"))
            }
        };
    }

    private static void SeedCurriculumForSft(AppDbContext db)
    {
        db.CanonicalConcepts.Add(CanonicalConceptRecord.Create(
            "concept-sft", "Graphs", "الرسوم البيانية", "Graph traversal", "اجتياز الرسم", "Algorithms"));
        db.ReusableUnits.Add(ReusableUnit.Create(
            "unit-graphs", "concept-sft", "Graph Traversals", "اجتياز الرسوم البيانية",
            "BFS and DFS", "عرض وعمق", "intermediate", 40, "[]"));
        db.UnitSessions.Add(UnitSession.Create(
            "sess-graphs-1", "unit-graphs", "Breadth-First Search", "البحث بالعرض", "BFS overview", "نظرة عامة", 1, 15));
        db.UnitSections.Add(UnitSection.Create(
            "sec-graphs-1", "unit-graphs", "theory", "BFS Queue", "طابور BFS",
            "BFS visits nodes level by level using a queue.", "يزور البحث بالعرض العقد مستوى بمستوى.", 1,
            sessionId: "sess-graphs-1", codeSnippet: "queue.push(start);", codeLanguage: "cpp"));
        db.SaveChanges();
    }

    [Fact]
    public void AdminControllers_RequireAdminOrSuperAdminRoleAttribute()
    {
        var aiAuth = Assert.IsType<AuthorizeAttribute>(
            Attribute.GetCustomAttribute(typeof(AdminAiController), typeof(AuthorizeAttribute)));
        Assert.Equal("Admin,SuperAdmin", aiAuth.Roles);

        var intAuth = Assert.IsType<AuthorizeAttribute>(
            Attribute.GetCustomAttribute(typeof(AdminIntegrationsController), typeof(AuthorizeAttribute)));
        Assert.Equal("Admin,SuperAdmin", intAuth.Roles);
    }

    [Fact]
    public async Task AdminAi_UpdateSaveMaskPreserveClearAndTestLayer4AndExportSftWork()
    {
        // 1. Configure L1 Gemini + L2 Groq + L3 Ollama (no API key needed) + L4 enabled
        var saveRes = await _adminAi.UpdateAiConfig(new UpdateAiRuntimeConfigRequest(
            Primary: new UpdateAiLayerConfigDto("gemini", "gemini-2.5-flash", "AIzaSyTestSecretKey123456", null, Enabled: true),
            Secondary: new UpdateAiLayerConfigDto("groq", "llama-3.3-70b-versatile", "gsk_testSecret9999", null, Enabled: true),
            Tertiary: new UpdateAiLayerConfigDto("ollama", "learncs-mentor:latest", null, "http://localhost:11434", Enabled: true),
            EnableGuidedFallback: true,
            Temperature: 0.65,
            MaxTokens: 1600
        ), CancellationToken.None);

        var saveOk = Assert.IsType<OkObjectResult>(saveRes);
        var snap = Assert.IsType<AiRuntimeConfigSnapshotDto>(saveOk.Value);

        Assert.True(snap.IsAnyExternalLayerConfigured);
        Assert.True(snap.Layers[0].HasApiKey);
        Assert.DoesNotContain("AIzaSyTestSecretKey123456", snap.Layers[0].ApiKeyPreview);
        Assert.Contains("3456", snap.Layers[0].ApiKeyPreview);
        Assert.Equal("local", snap.Layers[2].Status);
        Assert.Equal("always_on", snap.Layers[3].Status);

        // 2. Partial update preserving existing key and then clearing L1 key cleanly
        var preserveRes = await _adminAi.UpdateAiConfig(new UpdateAiRuntimeConfigRequest(
            Primary: new UpdateAiLayerConfigDto("gemini", "gemini-2.5-pro", null, null, Enabled: true, ClearApiKey: false),
            Secondary: null,
            Tertiary: null,
            EnableGuidedFallback: true,
            Temperature: 0.5,
            MaxTokens: 1400
        ), CancellationToken.None);
        var preservedSnap = Assert.IsType<AiRuntimeConfigSnapshotDto>(Assert.IsType<OkObjectResult>(preserveRes).Value);
        Assert.True(preservedSnap.Layers[0].HasApiKey);
        Assert.Equal("gemini-2.5-pro", preservedSnap.Layers[0].ModelName);

        var clearedRes = await _adminAi.UpdateAiConfig(new UpdateAiRuntimeConfigRequest(
            Primary: new UpdateAiLayerConfigDto("gemini", "gemini-2.5-flash", null, null, Enabled: true, ClearApiKey: true),
            Secondary: null,
            Tertiary: null,
            EnableGuidedFallback: true,
            Temperature: 0.5,
            MaxTokens: 1400
        ), CancellationToken.None);
        var clearedSnap = Assert.IsType<AiRuntimeConfigSnapshotDto>(Assert.IsType<OkObjectResult>(clearedRes).Value);
        Assert.False(clearedSnap.Layers[0].HasApiKey);
        Assert.Equal("unconfigured", clearedSnap.Layers[0].Status);

        // 3. Test Layer 4 Cognitive RAG probe directly
        var testRes = await _adminAi.TestAiPipeline(layer: 4, CancellationToken.None);
        var testOk = Assert.IsType<OkObjectResult>(testRes);
        var testJson = JsonSerializer.Serialize(testOk.Value);
        Assert.Contains("learncs-cognitive-brain", testJson);
        Assert.Contains("\"Succeeded\":true", testJson);

        // 4. Export SFT JSONL datasets cleanly (ChatML & ShareGPT)
        var chatmlFile = Assert.IsType<FileContentResult>(
            await _adminAi.ExportFineTuningDataset("chatml", 100, CancellationToken.None));
        var chatmlText = Encoding.UTF8.GetString(chatmlFile.FileContents);
        Assert.Contains("\"messages\"", chatmlText);
        Assert.Contains("Breadth-First Search", chatmlText);

        var sharegptFile = Assert.IsType<FileContentResult>(
            await _adminAi.ExportFineTuningDataset("sharegpt", 100, CancellationToken.None));
        var sharegptText = Encoding.UTF8.GetString(sharegptFile.FileContents);
        Assert.Contains("\"conversations\"", sharegptText);
    }

    [Fact]
    public async Task AdminIntegrations_RoundTripsOAuthAndPaymentsCleanlyWithoutSecretLeaks()
    {
        var oaRes = await _adminIntegrations.UpdateOAuthConfig(new UpdateOAuthAdminConfigRequest(
            Google: new UpdateOAuthProviderRequest(true, "g-client-id", "g-secret-value-9876"),
            GitHub: new UpdateOAuthProviderRequest(true, "gh-client-id", "gh-secret-value-4321")
        ), CancellationToken.None);
        var oaDto = Assert.IsType<OAuthAdminConfigDto>(Assert.IsType<OkObjectResult>(oaRes).Value);
        Assert.True(oaDto.Google.Enabled);
        Assert.DoesNotContain("g-secret-value-9876", oaDto.Google.ClientSecretMasked);

        var payRes = await _adminIntegrations.UpdatePaymentConfig(new UpdatePaymentAdminConfigRequest(
            Fawry: new UpdateManualChannelRequest(true, "78910"),
            InstaPay: new UpdateManualChannelRequest(true, "real@instapay"),
            VodafoneCash: new UpdateManualChannelRequest(true, "01099887766"),
            Airtm: new UpdateManualChannelRequest(true, "pay@domain.com"),
            PayPal: new UpdatePayPalGatewayRequest(true, true, "pp@domain.com", "pp-cid", "pp-secret-xyz123"),
            Paymob: new UpdatePaymobGatewayRequest(true, ApiKey: "pm-key-9999", HmacSecret: "pm-hmac-8888", CardIntegrationId: "123", IframeId: "456")
        ), CancellationToken.None);
        var payDto = Assert.IsType<PaymentAdminConfigDto>(Assert.IsType<OkObjectResult>(payRes).Value);
        Assert.Equal("78910", payDto.Fawry.AccountValue);
        Assert.Equal("real@instapay", payDto.InstaPay.AccountValue);
        Assert.True(payDto.PayPal.HasClientSecret);
        Assert.DoesNotContain("pp-secret-xyz123", payDto.PayPal.ClientSecretMasked);
        Assert.True(payDto.Paymob.HasHmacSecret);
    }
}

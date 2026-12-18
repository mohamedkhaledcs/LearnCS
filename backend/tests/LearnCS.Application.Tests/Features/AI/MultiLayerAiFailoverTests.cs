using LearnCS.Application.Contracts.AI;
using LearnCS.Infrastructure.AI;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Moq;
using Xunit;

namespace LearnCS.Application.Tests.Features.AI;

public class MultiLayerAiFailoverTests
{
    private static ServiceProvider BuildTestServiceProvider()
    {
        var services = new ServiceCollection();
        var dbName = $"learncs-ai-test-{Guid.NewGuid()}";
        services.AddDbContext<AppDbContext>(opt => opt.UseInMemoryDatabase(dbName));
        return services.BuildServiceProvider();
    }

    [Fact]
    public async Task CompleteAsync_UnconfiguredExternalLayers_RoutesCleanlyToLayer4CurriculumRag()
    {
        using var sp = BuildTestServiceProvider();
        var scopeFactory = sp.GetRequiredService<IServiceScopeFactory>();

        var opts = Options.Create(new AiOptions
        {
            Provider = "none",
            FallbackProvider = "none",
            TertiaryProvider = "none",
            EnableGuidedFallback = true
        });

        var state = new AiPipelineStateService(scopeFactory, opts);

        var ragMock = new Mock<ICurriculumKnowledgeService>();
        ragMock.Setup(k => k.SearchAsync("Explain B-Tree index", null, null, It.IsAny<int>(), It.IsAny<CancellationToken>()))
            .ReturnsAsync([
                new CurriculumKnowledgeMatch(
                    UnitId: "unit-db-indexing-foundations",
                    UnitTitleEn: "Database Indexing & B-Tree Internals",
                    UnitTitleAr: "فهارس قواعد البيانات وشجرة B-Tree",
                    SessionId: "sess-db-idx-btree",
                    SessionTitleEn: "Balanced B+ Trees & Disk Page Splits",
                    SessionTitleAr: "أشجار B+ المتوازنة وتقسيم الصفحات",
                    Difficulty: "intermediate",
                    ExcerptEn: "B+ Trees keep sorted keys inside balanced disk pages for O(log N) lookups.",
                    ExcerptAr: "تحافظ شجرة B+ على المفاتيح مرتبة في صفحات متوازنة لوصول O(log N).",
                    PitfallEn: "Skipping composite index leftmost prefix silently degrades to full scan.",
                    PitfallAr: "إهمال العمود الأيسر في الفهرس المركب يسبب مسحاً شاملاً للجدول.",
                    SummaryEn: null,
                    SummaryAr: null,
                    CodeSnippet: "CREATE INDEX idx_orders_user ON orders(user_id, created_at);",
                    CodeLanguage: "sql",
                    InteractiveModules: ["sql-query-visualizer"],
                    RelevanceScore: 30
                )
            ]);

        var provider = new ConfigurableLlmProvider(state, ragMock.Object);

        var result = await provider.CompleteAsync(
            new LlmCompletionRequest(
                [new LlmChatMessage(LlmRole.User, "Explain B-Tree index")],
                MentorMode: "Explain"
            )
        );

        Assert.True(result.IsSuccess);
        Assert.Equal("L4:learncs-cognitive-brain", result.ModelUsed);
        Assert.Contains("Database Indexing & B-Tree Internals", result.Content);
        Assert.Contains("/roadmap/unit/unit-db-indexing-foundations", result.Content);
        Assert.Contains("CREATE INDEX idx_orders_user", result.Content);
    }

    [Fact]
    public async Task CompleteAsync_HintMode_WithholdsCodeAndGivesSocraticQuestions()
    {
        using var sp = BuildTestServiceProvider();
        var scopeFactory = sp.GetRequiredService<IServiceScopeFactory>();

        var opts = Options.Create(new AiOptions { EnableGuidedFallback = true });
        var state = new AiPipelineStateService(scopeFactory, opts);

        var ragMock = new Mock<ICurriculumKnowledgeService>();
        ragMock.Setup(k => k.SearchAsync(It.IsAny<string>(), null, null, It.IsAny<int>(), It.IsAny<CancellationToken>()))
            .ReturnsAsync([
                new CurriculumKnowledgeMatch(
                    UnitId: "unit-binary-search-foundations",
                    UnitTitleEn: "Binary Search Foundations",
                    UnitTitleAr: "أساسيات البحث الثنائي",
                    SessionId: "sess-bs-core",
                    SessionTitleEn: "Invariants & Overflow-Safe Midpoint",
                    SessionTitleAr: "الثوابت ومنع تجاوز المنتصف",
                    Difficulty: "beginner",
                    ExcerptEn: "Narrow sorted intervals by half cleanly.",
                    ExcerptAr: "تقليص النطاق المرتب إلى النصف في كل خطوة.",
                    PitfallEn: "Using while (lo < hi) without matching hi = mid loses the final index.",
                    PitfallAr: "عدم تطابق شرط الحلقة مع تحديث المؤشر يضيع آخر عنصر.",
                    SummaryEn: null,
                    SummaryAr: null,
                    CodeSnippet: "int mid = lo + (hi - lo) / 2;",
                    CodeLanguage: "cpp",
                    InteractiveModules: ["binary-search-visualizer"],
                    RelevanceScore: 25
                )
            ]);

        var provider = new ConfigurableLlmProvider(state, ragMock.Object);

        var result = await provider.CompleteAsync(
            new LlmCompletionRequest(
                [new LlmChatMessage(LlmRole.User, "Give me a hint on binary search boundaries")],
                MentorMode: "Hint",
                DetectedIntent: AiIntentType.SocraticHint
            )
        );

        Assert.True(result.IsSuccess);
        Assert.Contains("Progressive Socratic Hint", result.Content);
        Assert.DoesNotContain("int mid = lo + (hi - lo) / 2;", result.Content);
    }

    [Fact]
    public async Task CompleteAsync_UnreachableUpstreamLayers_FailsOverAndOpensCircuitBreaker()
    {
        using var sp = BuildTestServiceProvider();
        var scopeFactory = sp.GetRequiredService<IServiceScopeFactory>();

        var opts = Options.Create(new AiOptions
        {
            Provider = "openai",
            ModelName = "gpt-4o-mini",
            ApiKey = "sk-test-invalid-local",
            Endpoint = "http://127.0.0.1:59999/v1/chat/completions",
            FallbackProvider = "groq",
            FallbackModelName = "llama-3.3-70b-versatile",
            FallbackApiKey = "gsk-test-invalid-local",
            FallbackEndpoint = "http://127.0.0.1:59998/v1/chat/completions",
            TertiaryProvider = "ollama",
            TertiaryModelName = "qwen2.5-coder",
            TertiaryEndpoint = "http://127.0.0.1:59997/v1/chat/completions",
            EnableGuidedFallback = true
        });

        var state = new AiPipelineStateService(scopeFactory, opts);
        var provider = new ConfigurableLlmProvider(state, null);

        // Two requests fail across L1->L2->L3 and recover gracefully into Layer 4
        var r1 = await provider.CompleteAsync(new LlmCompletionRequest([new LlmChatMessage(LlmRole.User, "Explain Deadlocks")]));
        var r2 = await provider.CompleteAsync(new LlmCompletionRequest([new LlmChatMessage(LlmRole.User, "Explain Deadlocks")]));

        Assert.True(r1.IsSuccess);
        Assert.True(r2.IsSuccess);
        Assert.Equal("L4:learncs-cognitive-brain (failover)", r1.ModelUsed);

        var snap = await provider.GetSnapshotAsync();
        Assert.True(snap.IsAnyExternalLayerConfigured);
        Assert.All(snap.Layers.Where(l => l.LayerNumber <= 3), l =>
        {
            Assert.Equal("cooldown", l.Status);
            Assert.True(l.CooldownRemainingSeconds > 0);
        });
        Assert.Equal("always_on", snap.Layers.First(l => l.LayerNumber == 4).Status);

        await provider.ResetCircuitBreakersAsync();
        var resetSnap = await provider.GetSnapshotAsync();
        Assert.Equal("ready", resetSnap.Layers[0].Status);
    }
}

using System.Net;
using System.Net.Sockets;
using System.Text;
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

    [Fact]
    public void EndpointNormalization_HandlesBaseUrlsAndFullEndpointsCleanly()
    {
        Assert.Equal("http://localhost:11434/v1/chat/completions",
            ConfigurableLlmProvider.NormalizeOpenAiEndpoint("http://localhost:11434", "ollama"));
        Assert.Equal("http://localhost:11434/v1/chat/completions",
            ConfigurableLlmProvider.NormalizeOpenAiEndpoint("http://localhost:11434/v1/", "ollama"));
        Assert.Equal("https://api.groq.com/openai/v1/chat/completions",
            ConfigurableLlmProvider.NormalizeOpenAiEndpoint("https://api.groq.com/openai/v1", "groq"));
        Assert.Equal("https://custom.proxy/v1/chat/completions",
            ConfigurableLlmProvider.NormalizeOpenAiEndpoint("https://custom.proxy/v1/chat/completions", "openai"));

        Assert.Equal("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            ConfigurableLlmProvider.NormalizeGeminiEndpoint(null, "gemini-2.5-flash", stream: false));
        Assert.Equal("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse",
            ConfigurableLlmProvider.NormalizeGeminiEndpoint("https://generativelanguage.googleapis.com", "gemini-2.5-flash", stream: true));
    }

    [Fact]
    public async Task StreamCompleteAsync_Layer1RateLimited429_FailsOverToLiveLayer2Stream()
    {
        using var l1Server = StartInlineHttpServer(statusCode: 429, contentType: "application/json", body: "{\"error\":\"rate_limited\"}");
        using var l2Server = StartInlineHttpServer(
            statusCode: 200,
            contentType: "text/event-stream",
            body: "data: {\"choices\":[{\"delta\":{\"content\":\"Binary \"}}]}\n\ndata: {\"choices\":[{\"delta\":{\"content\":\"Search\"}}],\"usage\":{\"prompt_tokens\":12,\"completion_tokens\":2}}\n\ndata: [DONE]\n\n");

        using var sp = BuildTestServiceProvider();
        var scopeFactory = sp.GetRequiredService<IServiceScopeFactory>();

        var opts = Options.Create(new AiOptions
        {
            Provider = "openai",
            ModelName = "gpt-4o-mini",
            ApiKey = "sk-test-l1",
            Endpoint = l1Server.EndpointUrl,
            FallbackProvider = "groq",
            FallbackModelName = "llama-3.3-70b-versatile",
            FallbackApiKey = "gsk-test-l2",
            FallbackEndpoint = l2Server.EndpointUrl,
            EnableGuidedFallback = true
        });

        var state = new AiPipelineStateService(scopeFactory, opts);
        var provider = new ConfigurableLlmProvider(state, null);

        var streamedText = new StringBuilder();
        string? finalModel = null;
        int outTokens = 0;

        await foreach (var chunk in provider.StreamCompleteAsync(new LlmCompletionRequest([new LlmChatMessage(LlmRole.User, "Hi")])))
        {
            if (!string.IsNullOrEmpty(chunk.TextDelta)) streamedText.Append(chunk.TextDelta);
            if (chunk.IsFinal)
            {
                finalModel = chunk.ModelUsed;
                outTokens = chunk.OutputTokens;
            }
        }

        Assert.Equal("Binary Search", streamedText.ToString());
        Assert.Equal("L2:groq/llama-3.3-70b-versatile", finalModel);
        Assert.Equal(2, outTokens);

        // HTTP 429 on L1 must immediately cool down L1 while L2 stays ready
        var snap = await provider.GetSnapshotAsync();
        Assert.Equal("cooldown", snap.Layers[0].Status);
        Assert.Equal("ready", snap.Layers[1].Status);
    }

    private sealed class InlineHttpStub : IDisposable
    {
        private readonly HttpListener _listener;
        private readonly CancellationTokenSource _cts = new();
        private readonly Task _loop;
        public string EndpointUrl { get; }

        public InlineHttpStub(int statusCode, string contentType, string body)
        {
            var tcp = new TcpListener(IPAddress.Loopback, 0);
            tcp.Start();
            var port = ((IPEndPoint)tcp.LocalEndpoint).Port;
            tcp.Stop();

            EndpointUrl = $"http://127.0.0.1:{port}/v1/chat/completions";
            _listener = new HttpListener();
            _listener.Prefixes.Add($"http://127.0.0.1:{port}/");
            _listener.Start();

            _loop = Task.Run(async () =>
            {
                while (!_cts.IsCancellationRequested)
                {
                    HttpListenerContext ctx;
                    try { ctx = await _listener.GetContextAsync(); }
                    catch { break; }

                    var bytes = Encoding.UTF8.GetBytes(body);
                    ctx.Response.StatusCode = statusCode;
                    ctx.Response.ContentType = contentType;
                    ctx.Response.ContentLength64 = bytes.Length;
                    await ctx.Response.OutputStream.WriteAsync(bytes);
                    ctx.Response.Close();
                }
            });
        }

        public void Dispose()
        {
            _cts.Cancel();
            try { _listener.Stop(); _listener.Close(); } catch { }
            _cts.Dispose();
        }
    }

    private static InlineHttpStub StartInlineHttpServer(int statusCode, string contentType, string body)
        => new(statusCode, contentType, body);
}

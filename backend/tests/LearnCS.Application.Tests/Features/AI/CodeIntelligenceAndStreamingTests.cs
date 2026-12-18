using LearnCS.Application.Contracts.AI;
using LearnCS.Infrastructure.AI;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Moq;
using Xunit;

namespace LearnCS.Application.Tests.Features.AI;

public class CodeIntelligenceAndStreamingTests
{
    private readonly CodeIntelligenceAnalyzer _analyzer = new();

    [Fact]
    public void AnalyzeCode_CppNestedLoopsWithEndlAndMidOverflow_DetectsComplexityAndPitfalls()
    {
        var code = """
            ```cpp
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    int mid = (low + high) / 2;
                    cout << a[j] << endl;
                }
            }
            ```
            """;

        var report = _analyzer.AnalyzeCode(code);

        Assert.True(report.HasCode);
        Assert.Equal("cpp", report.DetectedLanguage);
        Assert.Equal(2, report.LoopDepth);
        Assert.Contains("O(N^2)", report.EstimatedTimeComplexity);
        Assert.Contains(report.Findings, f => f.TitleEn.Contains("Overflow"));
        Assert.Contains(report.Findings, f => f.TitleEn.Contains("endl"));
    }

    [Fact]
    public void ClassifyIntent_ArabicComparisonQuery_ExtractsComparisonPair()
    {
        var intent = _analyzer.ClassifyIntent(
            "ما الفرق بين BFS و DFS في البحث؟",
            "Study",
            out _,
            out var pair);

        Assert.Equal(AiIntentType.Comparison, intent);
        Assert.NotNull(pair);
        Assert.Contains("BFS", pair!.Value.TermA);
        Assert.Contains("DFS", pair.Value.TermB);
    }

    [Fact]
    public void AnalyzeCode_SqlDeleteWithoutWhere_FlagsCriticalHazard()
    {
        var report = _analyzer.AnalyzeCode("SELECT * FROM users;\nDELETE FROM sessions;");

        Assert.True(report.HasCode);
        Assert.Equal("sql", report.DetectedLanguage);
        Assert.Contains(report.Findings, f => f.Severity == "critical" && f.TitleEn.Contains("WHERE"));
    }

    [Fact]
    public void AnalyzeCode_SingleLineNestedLoops_StillDetectsQuadraticDepth()
    {
        var report = _analyzer.AnalyzeCode("for(int i=0;i<n;i++){ for(int j=0;j<n;j++){ sum += j; } }");

        Assert.True(report.HasCode);
        Assert.Equal(2, report.LoopDepth);
        Assert.Contains("O(N^2)", report.EstimatedTimeComplexity);
    }

    [Fact]
    public async Task StreamCompleteAsync_ComparisonQueryOffline_StreamsMarkdownTableAndFollowUps()
    {
        var services = new ServiceCollection();
        services.AddDbContext<AppDbContext>(opt => opt.UseInMemoryDatabase($"stream-test-{Guid.NewGuid()}"));
        using var sp = services.BuildServiceProvider();
        var state = new AiPipelineStateService(sp.GetRequiredService<IServiceScopeFactory>(), Options.Create(new AiOptions { EnableGuidedFallback = true }));

        var ragMock = new Mock<ICurriculumKnowledgeService>();
        var bfsMatch = new CurriculumKnowledgeMatch("unit-graph-traversal-bfs-dfs", "BFS & Shortest Paths", "بحث العرض BFS", null, null, null, "intermediate", "BFS uses a FIFO queue for shortest unweighted hops.", "يستخدم BFS طابور FIFO.", "Never omit visited set.", "لا تنس مصفوفة الزيارة.", null, null, null, null, Array.Empty<string>(), 30);
        var dfsMatch = new CurriculumKnowledgeMatch("unit-graph-traversal-bfs-dfs", "DFS & Cycle Detection", "بحث العمق DFS", null, null, null, "intermediate", "DFS uses recursion stack to detect cycles and back edges.", "يستخدم DFS المكدس أو الاستدعاء الذاتي.", "Watch stack overflow depth.", "انتبه لعمق المكدس.", null, null, null, null, Array.Empty<string>(), 28);

        ragMock.Setup(k => k.SearchAsync(It.IsAny<string>(), null, null, It.IsAny<int>(), It.IsAny<CancellationToken>())).ReturnsAsync([bfsMatch]);
        ragMock.Setup(k => k.SearchProjectsAsync(It.IsAny<string>(), It.IsAny<int>(), It.IsAny<CancellationToken>())).ReturnsAsync(Array.Empty<ProjectKnowledgeMatch>());
        ragMock.Setup(k => k.SearchComparisonPairAsync("BFS", "DFS", It.IsAny<CancellationToken>())).ReturnsAsync(([bfsMatch], [dfsMatch]));

        var provider = new ConfigurableLlmProvider(state, ragMock.Object);

        var chunks = new List<LlmStreamChunk>();
        await foreach (var ch in provider.StreamCompleteAsync(new LlmCompletionRequest(
            [new LlmChatMessage(LlmRole.User, "Compare BFS vs DFS")],
            MentorMode: "Explain",
            DetectedIntent: AiIntentType.Comparison,
            ComparisonTermA: "BFS",
            ComparisonTermB: "DFS"
        )))
        {
            chunks.Add(ch);
        }

        var fullText = string.Concat(chunks.Select(c => c.TextDelta));
        var last = chunks.Last();

        Assert.Contains("| Dimension | BFS | DFS |", fullText);
        Assert.Contains("BFS uses a FIFO queue", fullText);
        Assert.True(last.IsFinal);
        Assert.Equal("L4:learncs-cognitive-brain", last.ModelUsed);
        Assert.NotEmpty(last.FollowUpSuggestions ?? []);
        Assert.NotEmpty(last.Sources ?? []);
    }
}

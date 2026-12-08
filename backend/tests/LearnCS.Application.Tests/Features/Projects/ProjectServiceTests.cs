using LearnCS.Application.Contracts.Persistence;
using LearnCS.Application.Features.Projects.DTOs;
using LearnCS.Application.Features.Projects.Services;
using LearnCS.Domain.Identity;
using LearnCS.Domain.Learning;
using Moq;
using Xunit;

namespace LearnCS.Application.Tests.Features.Projects;

public class ProjectServiceTests
{
    private readonly Mock<IProjectRepository> _projectRepoMock = new();
    private readonly Mock<IUserRepository> _userRepoMock = new();
    private readonly Mock<IUnitOfWork> _unitOfWorkMock = new();
    private readonly ProjectService _sut;

    public ProjectServiceTests()
    {
        _sut = new ProjectService(_projectRepoMock.Object, _userRepoMock.Object, _unitOfWorkMock.Object);
    }

    [Fact]
    public async Task SubmitProject_EmptyUrls_ReturnsInvalidInput()
    {
        var result = await _sut.SubmitProjectAsync(Guid.NewGuid(), Guid.NewGuid(), new SubmitProjectRequest(null, null, "Notes only"));

        Assert.False(result.IsSuccess);
        Assert.Equal("INVALID_INPUT", result.ErrorCode);
    }

    [Fact]
    public async Task SubmitProject_UnsafeJavascriptUrl_ReturnsInvalidInput()
    {
        var result = await _sut.SubmitProjectAsync(
            Guid.NewGuid(),
            Guid.NewGuid(),
            new SubmitProjectRequest("javascript:alert(1)", null, "Exploit test"));

        Assert.False(result.IsSuccess);
        Assert.Equal("INVALID_INPUT", result.ErrorCode);
    }

    [Fact]
    public async Task SubmitProject_ValidHttpsRepo_SubmitsSuccessfully()
    {
        var userId = Guid.NewGuid();
        var user = User.Create("projuser", "proj@example.com", "hash");
        var project = Project.Create("Mini Database Engine", "mini-database", ProjectDifficulty.Advanced, 20, "SQL + WAL");
        project.Publish();

        _userRepoMock.Setup(r => r.FindByIdAsync(userId, It.IsAny<CancellationToken>())).ReturnsAsync(user);
        _projectRepoMock.Setup(r => r.FindByIdAsync(project.Id, It.IsAny<CancellationToken>())).ReturnsAsync(project);
        _projectRepoMock.Setup(r => r.GetUserSubmissionAsync(userId, project.Id, It.IsAny<CancellationToken>())).ReturnsAsync((ProjectSubmission?)null);

        var result = await _sut.SubmitProjectAsync(
            userId,
            project.Id,
            new SubmitProjectRequest("https://github.com/student/mini-db", null, "Implemented B-Tree and WAL."));

        Assert.True(result.IsSuccess);
        Assert.NotNull(result.Value);
        Assert.Equal("Submitted", result.Value.Status);
        Assert.Equal("https://github.com/student/mini-db", result.Value.RepositoryUrl);
        _projectRepoMock.Verify(r => r.AddSubmission(It.IsAny<ProjectSubmission>()), Times.Once);
        _unitOfWorkMock.Verify(u => u.SaveChangesAsync(It.IsAny<CancellationToken>()), Times.Once);
    }
}

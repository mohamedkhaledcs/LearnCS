using System.Text.Json;
using LearnCS.Domain.Platform;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.Infrastructure.Persistence;

internal static class PlatformSettingStore
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = false
    };

    public static async Task<(T? Value, DateTime? UpdatedAtUtc)> GetAsync<T>(
        AppDbContext db,
        string key,
        CancellationToken cancellationToken = default) where T : class
    {
        var normalizedKey = key.Trim().ToLowerInvariant();
        var row = await db.PlatformSettings
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.SettingKey == normalizedKey, cancellationToken);

        if (row == null || string.IsNullOrWhiteSpace(row.ValueJson))
            return (null, null);

        try
        {
            var value = JsonSerializer.Deserialize<T>(row.ValueJson, JsonOptions);
            return (value, row.UpdatedAt);
        }
        catch
        {
            return (null, row.UpdatedAt);
        }
    }

    public static async Task<DateTime> UpsertAsync<T>(
        AppDbContext db,
        string key,
        T payload,
        Guid? actorUserId,
        CancellationToken cancellationToken = default)
    {
        var normalizedKey = key.Trim().ToLowerInvariant();
        var serialized = JsonSerializer.Serialize(payload, JsonOptions);

        var row = await db.PlatformSettings
            .FirstOrDefaultAsync(x => x.SettingKey == normalizedKey, cancellationToken);

        if (row == null)
        {
            row = PlatformSetting.Create(normalizedKey, serialized, actorUserId);
            db.PlatformSettings.Add(row);
        }
        else
        {
            row.UpdateValue(serialized, actorUserId);
        }

        await db.SaveChangesAsync(cancellationToken);
        return row.UpdatedAt ?? DateTime.UtcNow;
    }

    public static string? MaskSecret(string? secret)
    {
        if (string.IsNullOrWhiteSpace(secret))
            return null;

        var trimmed = secret.Trim();
        if (trimmed.Length <= 8)
            return new string('*', Math.Max(4, trimmed.Length));

        return $"{trimmed[..4]}••••{trimmed[^4..]}";
    }
}

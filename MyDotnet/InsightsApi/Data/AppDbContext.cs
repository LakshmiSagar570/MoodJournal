using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<MoodEntry> MoodEntries { get; set; }
    public DbSet<MoodSuggestion> MoodSuggestions { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<MoodEntry>(entity =>
        {
            entity.Property(e => e.Mood).IsRequired().HasMaxLength(20);
            entity.Property(e => e.Note).HasMaxLength(500);
            entity.Property(e => e.Activities).HasColumnType("json");
        });
        modelBuilder.Entity<MoodSuggestion>(entity =>
        {
            entity.Property(e => e.Mood).IsRequired().HasMaxLength(20);
            entity.Property(e => e.SuggestionText).IsRequired().HasMaxLength(500);
        });
    }
}

public class MoodEntry
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public DateTime EntryDate { get; set; }
    public string Mood { get; set; }
    public string Activities { get; set; } // JSON string
    public string Note { get; set; }
}

public class MoodSuggestion
{
    public int Id { get; set; }
    public string Mood { get; set; }
    public string SuggestionText { get; set; }
}
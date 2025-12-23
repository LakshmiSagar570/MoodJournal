using Microsoft.EntityFrameworkCore;
using MoodJournalAPI.Models;

namespace MoodJournalAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<MoodEntry> MoodEntries { get; set; }
    }
}

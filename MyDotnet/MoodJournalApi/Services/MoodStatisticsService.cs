using MoodJournalAPI.Data;
using MoodJournalAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace MoodJournalAPI.Services
{
    public class MoodStatisticsService
    {
        private readonly AppDbContext _context;

        public MoodStatisticsService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<MoodStat>> GetMoodStatsAsync(int userId, DateTime? startDate = null)
        {
            try
            {
                var query = _context.MoodEntries.Where(m => m.UserId == userId);
                
                if (startDate.HasValue)
                {
                    // Compare dates by day, not by exact timestamp
                    var startOfDay = startDate.Value.Date;
                    query = query.Where(m => m.Date.Date >= startOfDay);
                }

                var stats = await query
                    .GroupBy(m => m.Mood)
                    .Select(g => new MoodStat { Mood = g.Key, Count = g.Count() })
                    .ToListAsync();

                return stats;
            }
            catch (Exception ex)
            {
                // Log the exception if you have logging configured
                Console.WriteLine($"Error in GetMoodStatsAsync: {ex.Message}");
                return new List<MoodStat>(); // Return empty list instead of throwing
            }
        }
        public async Task<List<ChartData>> GetChartDataAsync(int userId, DateTime startDate, DateTime endDate, string groupBy)
        {
            var query = _context.MoodEntries.Where(e => e.UserId == userId && e.Date >= startDate && e.Date <= endDate);

            if (groupBy == "day")
            {
                return await query
                    .GroupBy(e => e.Date.Date)
                    .Select(g => new ChartData { Label = g.Key.ToString("yyyy-MM-dd"), Value = g.Average(e => e.MoodValue) })
                    .OrderBy(d => d.Label)
                    .ToListAsync();
            }
            else if (groupBy == "month")
            {
                return await query
                    .GroupBy(e => new { e.Date.Year, e.Date.Month })
                    .Select(g => new ChartData { Label = new DateTime(g.Key.Year, g.Key.Month, 1).ToString("yyyy-MM"), Value = g.Average(e => e.MoodValue) })
                    .OrderBy(d => d.Label)
                    .ToListAsync();
            }

            return new List<ChartData>();
        }
    }

    public class MoodStat
    {
        public string Mood { get; set; } = string.Empty;
        public int Count { get; set; }
    }

    public class ChartData
    {
        public string Label { get; set; } = string.Empty;
        public double Value { get; set; }
    }
}
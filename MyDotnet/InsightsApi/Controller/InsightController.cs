using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class InsightController : ControllerBase
{
    private readonly AppDbContext _context;

    public InsightController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("week")]
    public async Task<IActionResult> GetWeekInsights()
    {
        var userIdClaim = User.FindFirst("sub")?.Value;
        if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out int userId))
        {
            return Unauthorized();
        }

        var endDate = DateTime.UtcNow.Date;
        var startDate = endDate.AddDays(-6);

        var entries = await _context.MoodEntries
            .Where(e => e.UserId == userId && e.EntryDate >= startDate && e.EntryDate <= endDate)
            .OrderBy(e => e.EntryDate)
            .ToListAsync();

        if (entries == null || entries.Count == 0)
        {
            return NotFound("No mood entries found for the past week.");
        }

        var moodMap = new Dictionary<string, int>
        {
            { "Awful", 1 }, { "Down", 2 }, { "Okay", 3 }, { "Good", 4 }, { "Amazing", 5 }
        };

        var moodCount = moodMap.ToDictionary(kvp => kvp.Key, kvp => 0);
        foreach (var entry in entries)
        {
            if (moodCount.ContainsKey(entry.Mood))
            {
                moodCount[entry.Mood]++;
            }
        }

        int totalEntries = entries.Count;
        var moodDistribution = moodCount.Select(kvp => new
        {
            Mood = kvp.Key,
            Percentage = (int)Math.Round((double)kvp.Value / totalEntries * 100)
        }).ToList();

        double avgMoodValue = entries.Average(e => moodMap.ContainsKey(e.Mood) ? moodMap[e.Mood] : 3);
        string avgMood = moodMap.OrderBy(kvp => Math.Abs(kvp.Value - avgMoodValue)).First().Key;

        var allActivities = entries
            .SelectMany(e => JsonConvert.DeserializeObject<List<string>>(e.Activities ?? "[]"))
            .Distinct()
            .ToList();

        var activityImpacts = allActivities.Select(activity =>
        {
            var entriesWithActivity = entries
                .Where(e => JsonConvert.DeserializeObject<List<string>>(e.Activities ?? "[]").Contains(activity))
                .ToList();
            double avgScore = entriesWithActivity.Any()
                ? entriesWithActivity.Average(e => moodMap.ContainsKey(e.Mood) ? moodMap[e.Mood] : 3)
                : 0;
            return new { Activity = activity, AverageMoodScore = avgScore };
        }).ToList();

        var suggestions = await _context.MoodSuggestions
            .Where(s => s.Mood == avgMood)
            .Select(s => s.SuggestionText)
            .ToListAsync();

        var response = new
        {
            WeekEntries = entries.Select(e => new
            {
                e.Id,
                e.UserId,
                EntryDate = e.EntryDate.ToString("yyyy-MM-dd"),
                e.Mood,
                Activities = JsonConvert.DeserializeObject<List<string>>(e.Activities ?? "[]"),
                e.Note
            }),
            MoodDistribution = moodDistribution,
            AverageMood = avgMood,
            ActivityImpacts = activityImpacts,
            Suggestions = suggestions
        };

        return Ok(response);
    }
}
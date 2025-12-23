using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MoodJournalAPI.Data;
using MoodJournalAPI.Models;
using System.Security.Claims;

namespace MoodJournalAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class MoodController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MoodController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> AddMood([FromBody] MoodEntry entry)
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            
            var today = DateOnly.FromDateTime(DateTime.UtcNow);

            var existingEntry = await _context.MoodEntries
                .FirstOrDefaultAsync(m => m.UserId == userId && DateOnly.FromDateTime(m.Date) == today);
            
            if (existingEntry != null)
            {
                // Update existing entry
                existingEntry.Mood = entry.Mood;
                existingEntry.Activities = entry.Activities;
                existingEntry.Note = entry.Note;
                
                _context.MoodEntries.Update(existingEntry);
                await _context.SaveChangesAsync();
                return Ok(existingEntry);
            }
            else
            {
                // Create new entry
                entry.UserId = userId;
                entry.Date = DateTime.UtcNow;
                
                _context.MoodEntries.Add(entry);
                await _context.SaveChangesAsync();
                return Ok(entry);
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetMoods()
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            var moods = await _context.MoodEntries
                .Where(m => m.UserId == userId)
                .OrderByDescending(m => m.Date)
                .ToListAsync();

            return Ok(moods);
        }

        [HttpGet("week")]
        public async Task<IActionResult> GetMoodsForWeek()
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            var startDate = DateTime.UtcNow.AddDays(-7);

            var moods = await _context.MoodEntries
                .Where(m => m.UserId == userId && m.Date >= startDate)
                .OrderByDescending(m => m.Date)
                .ToListAsync();

            return Ok(moods);
        }

        [HttpGet("month")]
        public async Task<IActionResult> GetMoodsForMonth()
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            var startDate = DateTime.UtcNow.AddMonths(-1);

            var moods = await _context.MoodEntries
                .Where(m => m.UserId == userId && m.Date >= startDate)
                .OrderByDescending(m => m.Date)
                .ToListAsync();

            return Ok(moods);
        }

        [HttpGet("year")]
        public async Task<IActionResult> GetMoodsForYear()
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            var startDate = DateTime.UtcNow.AddYears(-1);

            var moods = await _context.MoodEntries
                .Where(m => m.UserId == userId && m.Date >= startDate)
                .OrderByDescending(m => m.Date)
                .ToListAsync();

            return Ok(moods);
        }
    }
}
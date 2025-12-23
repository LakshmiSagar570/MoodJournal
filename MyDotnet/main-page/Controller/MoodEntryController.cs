using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using main_page.Data;
using main_page.Models;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using System.ComponentModel.DataAnnotations;

namespace main_page.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class MoodEntryController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MoodEntryController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> SaveMoodEntry([FromBody] MoodEntry entry)
        {
            Console.WriteLine("Received MoodEntry payload: " + System.Text.Json.JsonSerializer.Serialize(entry));

            if (!ModelState.IsValid)
            {
                var errors = ModelState.Values.SelectMany(v => v.Errors).Select(e => e.ErrorMessage);
                Console.WriteLine("ModelState errors: " + string.Join("; ", errors));
                return BadRequest(ModelState);
            }

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId))
            {
                Console.WriteLine("Unauthorized: UserId claim missing or empty.");
                return Unauthorized();
            }

            try
            {
                entry.UserId = userId;
                entry.Date = DateTime.UtcNow;

                // Log activities for debugging
                var activities = entry.Activities != null ? string.Join(", ", entry.Activities) : "None";
                Console.WriteLine($"Received activities: {activities}");

                _context.MoodEntries.Add(entry);
                await _context.SaveChangesAsync();
                return Ok(new { message = "Mood entry saved to database", entry, activities });
            }
            catch (Exception ex)
            {
                Console.WriteLine("Exception in SaveMoodEntry: " + ex.Message);
                return StatusCode(500, new { message = "Error saving mood entry", error = ex.Message });
            }
        }

        [HttpPost("note")]
        public async Task<IActionResult> SaveNote([FromBody] NoteModel noteModel)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            try
            {
                var entry = new MoodEntry
                {
                    UserId = userId,
                    Note = noteModel.Note,
                    Date = DateTime.UtcNow
                };
                _context.MoodEntries.Add(entry);
                await _context.SaveChangesAsync();
                return Ok(new { message = "Note saved to database", entry });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error saving note", error = ex.Message });
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetUserEntries()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            try
            {
                var entries = await _context.MoodEntries
                    .Where(e => e.UserId == userId)
                    .OrderByDescending(e => e.Date)
                    .ToListAsync();
                return Ok(entries);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving entries", error = ex.Message });
            }
        }

        [HttpGet("streak")]
public async Task<IActionResult> GetStreak()
{
    var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
    if (string.IsNullOrEmpty(userId))
        return Unauthorized();

    try
    {
        var entries = await _context.MoodEntries
            .Where(e => e.UserId == userId)
            .OrderByDescending(e => e.Date)
            .Select(e => e.Date.Date)
            .ToListAsync();

        int streak = 0;
        var today = DateTime.UtcNow.Date;
        if (entries.Any() && entries[0] == today)
            streak++;

        for (int i = 1; i < entries.Count; i++)
        {
            if (entries[i] == entries[i - 1].AddDays(-1))
                streak++;
            else
                break;
        }
        return Ok(streak);
    }
    catch (Exception ex)
    {
        return StatusCode(500, new { message = "Error calculating streak", error = ex.Message });
    }
}
    }

    public class NoteModel
    {
        [Required]
        public string Note { get; set; } = string.Empty;
    }
}
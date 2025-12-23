using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MoodJournalAPI.Data;
using MoodJournalAPI.Services;

namespace MoodJournalAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class InsightsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly MoodStatisticsService _moodStatisticsService;

        public InsightsController(AppDbContext context, MoodStatisticsService moodStatisticsService)
        {
            _context = context;
            _moodStatisticsService = moodStatisticsService;
        }

        [HttpGet("stats")]
        public async Task<IActionResult> GetMoodStats()
        {
            try
            {
                var userId = int.Parse(User.FindFirst("id")!.Value);
                var stats = await _moodStatisticsService.GetMoodStatsAsync(userId);
                return Ok(stats);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = "Error retrieving mood statistics", error = ex.Message });
            }
        }

        [HttpGet("stats/week")]
        public async Task<IActionResult> GetWeeklyMoodStats()
        {
            try
            {
                var userId = int.Parse(User.FindFirst("id")!.Value);
                // Get entries from the last 7 days
                var startDate = DateTime.UtcNow.Date.AddDays(-6); // This week including today
                var stats = await _moodStatisticsService.GetMoodStatsAsync(userId, startDate);
                return Ok(stats);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = "Error retrieving weekly mood statistics", error = ex.Message });
            }
        }

        [HttpGet("stats/month")]
        public async Task<IActionResult> GetMonthlyMoodStats()
        {
            try
            {
                var userId = int.Parse(User.FindFirst("id")!.Value);
                // Get entries from the last 30 days
                var startDate = DateTime.UtcNow.Date.AddDays(-29); // This month including today
                var stats = await _moodStatisticsService.GetMoodStatsAsync(userId, startDate);
                return Ok(stats);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = "Error retrieving monthly mood statistics", error = ex.Message });
            }
        }

        [HttpGet("stats/year")]
        public async Task<IActionResult> GetYearlyMoodStats()
        {
            try
            {
                var userId = int.Parse(User.FindFirst("id")!.Value);
                // Get entries from the last 365 days
                var startDate = DateTime.UtcNow.Date.AddDays(-364); // This year including today
                var stats = await _moodStatisticsService.GetMoodStatsAsync(userId, startDate);
                return Ok(stats);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = "Error retrieving yearly mood statistics", error = ex.Message });
            }
        }

        [HttpGet("chart/week")]
        public async Task<IActionResult> GetWeeklyChartData()
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            var endDate = DateTime.UtcNow.Date;
            var startDate = endDate.AddDays(-6);
            var chartData = await _moodStatisticsService.GetChartDataAsync(userId, startDate, endDate, "day");
            return Ok(chartData);
        }

        [HttpGet("chart/month")]
        public async Task<IActionResult> GetMonthlyChartData()
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            var endDate = DateTime.UtcNow.Date;
            var startDate = endDate.AddMonths(-1).AddDays(1);
            var chartData = await _moodStatisticsService.GetChartDataAsync(userId, startDate, endDate, "day");
            return Ok(chartData);
        }

        [HttpGet("chart/year")]
        public async Task<IActionResult> GetYearlyChartData()
        {
            var userId = int.Parse(User.FindFirst("id")!.Value);
            var endDate = DateTime.UtcNow.Date;
            var startDate = endDate.AddYears(-1).AddDays(1);
            var chartData = await _moodStatisticsService.GetChartDataAsync(userId, startDate, endDate, "month");
            return Ok(chartData);
        }
    }
}
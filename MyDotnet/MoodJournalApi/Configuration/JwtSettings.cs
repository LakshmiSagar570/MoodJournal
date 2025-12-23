using System.ComponentModel.DataAnnotations;

namespace MoodJournalAPI.Configuration
{
    public sealed class JwtSettings
    {
        [Required]
        public string Key { get; set; } = string.Empty;

        [Required]
        public string Issuer { get; set; } = string.Empty;

        [Required]
        public string Audience { get; set; } = string.Empty;

        [Range(1, double.MaxValue)]
        public double ExpireMinutes { get; set; } = 60;
    }
}


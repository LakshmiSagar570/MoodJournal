using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
namespace main_page.Models
{
    public class MoodEntry
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Mood is required.")]
        public string Mood { get; set; } = string.Empty;
        public List<string> Activities { get; set; } = new();
        public string Note { get; set; } = string.Empty;
        public DateTime Date { get; set; }

        // Removed [Required] attribute because UserId is set by backend, not client
        public string UserId { get; set; } = string.Empty;
    }
}

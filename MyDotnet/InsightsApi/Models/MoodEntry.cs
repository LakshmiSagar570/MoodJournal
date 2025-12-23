using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MyDotNet.InsightsApi.Models
{
    public class MoodEntry
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }

        [Required]
        public DateTime EntryDate { get; set; }

        [Required]
        [MaxLength(20)]
        public string Mood { get; set; }

        public string Activities { get; set; } // Stored as JSON string, e.g., "[\"Exercise\", \"Work\"]"

        public string Note { get; set; }
    }
}

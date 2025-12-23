using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

using System.ComponentModel.DataAnnotations.Schema;

namespace MoodJournalAPI.Models
{
    public class MoodEntry
    {
        public int Id { get; set; }

        [Required]
        public required string Mood { get; set; }

        public string? Activities { get; set; }
        
        public string? Note { get; set; }
        
        public DateTime Date { get; set; } = DateTime.UtcNow;

        [NotMapped]
        public int MoodValue
        {
            get
            {
                return Mood switch
                {
                    "Amazing" => 5,
                    "Good" => 4,
                    "Okay" => 3,
                    "Down" => 2,
                    "Awful" => 1,
                    _ => 0,
                };
            }
        }

        [ForeignKey("User")]
        public int UserId { get; set; }
        public User? User { get; set; }
    }
}

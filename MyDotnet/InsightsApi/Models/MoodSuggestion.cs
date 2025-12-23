using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MyDotNet.InsightsApi.Models
{
    [Table("MoodSuggestions")]
    public class MoodSuggestion
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(20)]
        public string Mood { get; set; }

        [Required]
        [MaxLength(500)]
        public string SuggestionText { get; set; }
    }
}

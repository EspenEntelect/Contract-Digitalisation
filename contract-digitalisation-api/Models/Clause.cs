using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class Clause
    {
        [Key]
        public int ClauseID { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string RichText { get; set; }
        public string Interpretation { get; set; }
        public int ClauseOrder { get; set; }
        public ClauseCategory ClauseCategory { get; set; }
    }
}
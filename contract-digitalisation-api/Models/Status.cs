using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class Status
    {
        [Key]
        public int StatusID { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
    }
}
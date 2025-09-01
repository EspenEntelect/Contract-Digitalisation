using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class User
    {
        [Key]
        public int UserID { get; set; }
        public string ExternalID { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
    }
}

using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class CompanyType
    {
        [Key]
        public int TypeID { get; set; }
        public string Type { get; set; }
        public string Description { get; set; }
    }
}
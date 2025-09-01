using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class CompanyRepresentative
    {
        [Key]
        public int CompanyRepresentativeID { get; set; }
        public User User { get; set; }
        public Company Company { get; set; }
        public AssociationType AssociationType { get; set; }
    }
}

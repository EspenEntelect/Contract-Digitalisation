using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class Company
    {
        [Key]
        public int CompanyID { get; set; }
        public string ExternalID { get; set; }
        public int? ParentCompanyID { get; set; }
        public string Name { get; set; }
        public CompanyType CompanyType { get; set; }
        public List<CompanyRepresentative> CompanyRepresentatives { get; set; }
    }
}
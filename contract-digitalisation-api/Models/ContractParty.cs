using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace contractdigitalisation_api.Models
{
    public class ContractParty
    {
        [Key]
        public int ContractPartyID { get; set; }
        //public int CompanyID { get; set; }
        public Company Company { get; set; }
        public Contract Contract { get; set; }
    }
}

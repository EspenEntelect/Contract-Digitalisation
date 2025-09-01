using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace contractdigitalisation_api.Models
{
    public class ContractSignatory
    {
        [Key]
        public int ContractSignatoryID { get; set; }
        public int UserID { get; set; }
        public int ContractID { get; set; }
        public User User { get; set; }
        public Contract Contract { get; set; }
    }
}

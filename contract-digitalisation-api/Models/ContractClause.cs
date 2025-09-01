using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class ContractClause
    {
        [Key]
        public int ContractClauseID { get; set; }
        public Clause Clause { get; set; }
        public Contract Contract { get; set; }
    }
}
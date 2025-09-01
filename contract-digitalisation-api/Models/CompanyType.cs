using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class ContractType
    {
        [Key]
        public int ContractTypeID { get; set; }
        public string Type { get; set; }
        public string Description { get; set; }
    }
}
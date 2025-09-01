using contractdigitalisation_api.Models;

namespace contractdigitalisation_api.DTOs
{
    public class ContractSignatoryDTO
    {
        public int ContractSignatoryID { get; set; }
        public int UserID { get; set; }
        public int ContractID { get; set; }
    }
}

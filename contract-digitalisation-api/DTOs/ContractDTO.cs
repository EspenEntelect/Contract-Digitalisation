using contractdigitalisation_api.Models;
using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.DTOs
{
    public class ContractDTO
    {
        public string ContractIdentifier { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string VersionNumber { get; set; }
        public DateTime EffectiveDate { get; set; }
        public DateTime SignedDate { get; set; }
        public DateTime EndTime { get; set; }
        public string PhysicalStorageURL { get; set; }
        public int StatusID { get; set; }
        public int ContractTypeID { get; set; }
    }
}

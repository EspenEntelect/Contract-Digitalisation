using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace contractdigitalisation_api.Models
{
    public class Contract
    {
        [Key]
        public int ContractID { get; set; }
        public string ContractIdentifier { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        [MaxLength(20)]
        public string VersionNumber { get; set; }
        public DateTime EffectiveDate { get; set; }
        public DateTime SignedDate { get; set; }
        public DateTime EndTime { get; set; }
        public string PhysicalStorageURL { get; set; }
        public string CreatedBy { get; set; }
        public int StatusID { get; set; }
        public Status Status { get; set; }
        public ContractType ContractType { get; set; }
        public List<ContractParty> ContractParties { get; set; }
        public List<ContractSignatory> ContractSignatories { get; set; }
        public List<ContractClause> ContractClauses { get; set; }
    }
}
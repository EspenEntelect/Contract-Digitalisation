using contractdigitalisation_api.Models;

namespace contractdigitalisation_api.ViewModels
{
    public class ContractViewModel
    {
        public int ContractID { get; set; }
        public string ContractIdentifier { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string VersionNumber { get; set; }
        public DateTime EffectiveDate { get; set; }
        public DateTime SignedDate { get; set; }
        public DateTime EndTime { get; set; }
        public string PhysicalStorageURL { get; set; }
        public string CCBARepresentative { get; set; }
        public Status Status { get; set; }
        public List<Clause> Clauses { get; set; }
        
    }
}

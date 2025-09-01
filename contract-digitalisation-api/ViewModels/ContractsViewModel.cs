using contractdigitalisation_api.Models;

namespace contractdigitalisation_api.ViewModels
{
    public class ContractsViewModel
    {
        public List<ContractData> ContractData { get; set; }
        public int TotalRowCount { get; set; }
        public int FilterCount { get; set; }
        public MetaData MetaData { get; set; }

    }

    public class ContractData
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
        public Company CounterParty { get; set; }
        public User CCBARepresentative { get; set; }
        public Status Status { get; set; }
        public ContractType ContractType { get; set; }
    }

    public class MetaData
    {
        public int Drafts { get; set; }
        public int Sent { get; set; }
        public int Signed { get; set; }
        public int Active { get; set; }
        public int Expired { get; set; }
    }
}

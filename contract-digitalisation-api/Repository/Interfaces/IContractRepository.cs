using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.ViewModels;

namespace contractdigitalisation_api.Repository.Interfaces
{
    public interface IContractRepository
    {
        Task<ContractsViewModel> GetContractsAsync(string? searchString, string? status, string? counterParty, string? ccbaRepresentative, int pageNumber, int pageSize);
        Task<ContractViewModel> GetContractByIdAsync(string contractIdentifier);
        Task<Contract> CreateContractAsync(ContractDTO newContract);
        Task<Contract> UpdateContractAsync(int id, ContractDTO contractToUpdate);
        Task DeleteContractAsync(int id);
    }
}

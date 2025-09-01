using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;

namespace contractdigitalisation_api.Repository.Interfaces
{
    public interface IContractSignatoryRepository
    {
        Task<List<ContractSignatory>> GetContractSignatoriesAsync(int contractID);

        Task<ContractSignatory> CreateContractSignatoryAsync(ContractSignatoryDTO contractSignatory);
    }
}

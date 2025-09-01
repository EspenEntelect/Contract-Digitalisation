using System.Diagnostics.Contracts;
using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.Repository.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace contractdigitalisation_api.Repository
{
    public class ContractSignatoryRepository(ContractManagementContext context) : IContractSignatoryRepository
    {
        private readonly ContractManagementContext _context = context;

        public async Task<List<ContractSignatory>> GetContractSignatoriesAsync(int contractID)
        {
            var contractSignatory = await _context.ContractSignatory.Where(x => x.ContractID == contractID).ToListAsync();
            return contractSignatory;
        }

        public async Task<ContractSignatory> CreateContractSignatoryAsync(ContractSignatoryDTO newContractSignatory)
        {
            ContractSignatory contractSignatory = new()
            {
                ContractSignatoryID = newContractSignatory.ContractSignatoryID,
                UserID = newContractSignatory.UserID,
                ContractID = newContractSignatory.ContractID
            };

            await _context.ContractSignatory.AddAsync(contractSignatory);
            await _context.SaveChangesAsync();

            return contractSignatory;
        }
    }
}

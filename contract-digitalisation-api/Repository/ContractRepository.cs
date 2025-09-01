using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.Repository.Interfaces;
using contractdigitalisation_api.ViewModels;
using Microsoft.EntityFrameworkCore;

namespace contractdigitalisation_api.Repository
{
    public class ContractRepository(
        ContractManagementContext context,
        ILogger<ContractRepository> logger
        ) : IContractRepository
    {

        private readonly ContractManagementContext _context = context;
        private readonly ILogger _logger = logger;

        public async Task<ContractsViewModel> GetContractsAsync(string searchString, string status, string counterParty, string ccbaRepresentative, int pageNumber, int pageSize)
        {
            _logger.LogInformation("Getting {pageSize} contracts on page {pageNumber}", pageSize, pageNumber);

            var query = _context.Contract;
            var TotalRowCount = await query.CountAsync();
            var filteredContractQuery = query
                .OrderBy(c => c.ContractID)
                .Where(c =>
                    (string.IsNullOrEmpty(searchString) || c.Name.Contains(searchString) || c.ContractType.Type.Contains(searchString) || c.Status.Name.Contains(searchString) || c.ContractSignatories.Any(s => s.User.Name.Contains(searchString))) &&
                    (string.IsNullOrEmpty(status) || c.Status.Name == status) &&
                    (string.IsNullOrEmpty(counterParty) || c.ContractParties.Any(s => s.Company.Name.Contains(counterParty))) &&
                    (string.IsNullOrEmpty(ccbaRepresentative) || c.ContractParties.Any(cp => cp.Company.CompanyID == 1 && cp.Company.CompanyRepresentatives.Any(cr => cr.User.Name.Contains(ccbaRepresentative)))
                ));
            var filterCount = await filteredContractQuery.CountAsync();
            MetaData metaData = new()
            {
                Drafts = query.Where(c => c.Status.Name.ToLower() == "draft").Count(),
                Sent = query.Where(c => c.Status.Name.ToLower() == "sent").Count(),
                Signed = query.Where(c => c.Status.Name.ToLower() == "signed").Count(),
                Active = query.Where(c => c.Status.Name.ToLower() == "active").Count(),
                Expired = query.Where(c => c.Status.Name.ToLower() == "expired").Count(),
            };

            var contracts = await filteredContractQuery
              .Select(c => new ContractData
              {
                  ContractID = c.ContractID,
                  ContractIdentifier = c.ContractIdentifier,
                  Name = c.Name,
                  Description = c.Description,
                  ContractType = c.ContractType,
                  VersionNumber = c.VersionNumber,
                  EffectiveDate = c.EffectiveDate,
                  SignedDate = c.SignedDate,
                  EndTime = c.EndTime,
                  PhysicalStorageURL = c.PhysicalStorageURL,
                  Status = c.Status,
                  CounterParty = c.ContractParties
                    .Where(cp => cp.Company.CompanyID != 1) // not ccba
                    .Select(cp => cp.Company)
                    .FirstOrDefault(), // might be non deterministic
                  CCBARepresentative = c.ContractSignatories
                    .Where(s => _context.CompanyRepresentative
                        .Any(cr => cr.User.UserID == s.User.UserID && cr.Company.CompanyID == 1)) // ccba
                    .Select(s => s.User)
                    .FirstOrDefault(), // might be non deterministic
              })
              .Skip((pageNumber - 1) * pageSize)
              .Take(pageSize)
              .ToListAsync();

            ContractsViewModel contractVM = new()
            {
                ContractData = contracts,
                TotalRowCount = TotalRowCount,
                FilterCount = filterCount,
                MetaData = metaData,
            };

            return contractVM;
        }

        public async Task<Contract> CreateContractAsync(ContractDTO newContract)
        {
            Contract contract = new()
            {
                ContractIdentifier = newContract.ContractIdentifier,
                Name = newContract.Name,
                Description = newContract.Description,
                VersionNumber = newContract.VersionNumber,
                EffectiveDate = newContract.EffectiveDate,
                SignedDate = newContract.SignedDate,
                EndTime = newContract.EndTime,
                PhysicalStorageURL = newContract.PhysicalStorageURL,
                StatusID = newContract.StatusID
            };

            await _context.Contract.AddAsync(contract);
            await _context.SaveChangesAsync();

            return contract;
        }

        public async Task<Contract> UpdateContractAsync(int id, ContractDTO contractToUpdate)
        {
            var currentContract = await _context.Contract.FirstOrDefaultAsync(x => x.ContractID == id) ?? throw new Exception($"Contract with id {id} does not exist");

            currentContract.ContractIdentifier = contractToUpdate.ContractIdentifier;
            currentContract.Name = contractToUpdate.Name;
            currentContract.Description = contractToUpdate.Description;
            currentContract.VersionNumber = contractToUpdate.VersionNumber;
            currentContract.EffectiveDate = contractToUpdate.EffectiveDate;
            currentContract.SignedDate = contractToUpdate.SignedDate;
            currentContract.EndTime = contractToUpdate.EndTime;
            currentContract.PhysicalStorageURL = contractToUpdate.PhysicalStorageURL;
            currentContract.StatusID = contractToUpdate.StatusID;

            await _context.SaveChangesAsync();

            return currentContract;
        }

        public async Task DeleteContractAsync(int id)
        {
            var contract = await _context.Contract.FirstOrDefaultAsync(x => x.ContractID == id) ?? throw new Exception($"Contract with ID {id} not found.");

            _context.Contract.Remove(contract);
            await _context.SaveChangesAsync();
        }

        public async Task<ContractViewModel> GetContractByIdAsync(string contractIdentifier)
        {
            var contractWithClauses = await _context.Contract
                                        .Where(c => c.ContractIdentifier == contractIdentifier)
                                        .Select(c => new ContractViewModel
                                        {
                                            ContractID = c.ContractID,
                                            ContractIdentifier = c.ContractIdentifier,
                                            Name = c.Name,
                                            Description = c.Description,
                                            VersionNumber = c.VersionNumber,
                                            EffectiveDate = c.EffectiveDate,
                                            SignedDate = c.SignedDate,
                                            EndTime = c.EndTime,
                                            PhysicalStorageURL = c.PhysicalStorageURL,
                                            Status = c.Status,
                                            CCBARepresentative = c.ContractParties
                                                .Where(cp => cp.Company.ExternalID == "COMP001")
                                                .SelectMany(cp => cp.Company.CompanyRepresentatives)
                                                .Select(cr => cr.User.Name)
                                                .FirstOrDefault(),
                                            Clauses = c.ContractClauses
                                            .Select(cc => new Clause
                                            {
                                                ClauseID = cc.Clause.ClauseID,
                                                Name = cc.Clause.Name,
                                                Description = cc.Clause.Description,
                                                RichText = cc.Clause.RichText,
                                                Interpretation = cc.Clause.Interpretation,
                                                ClauseOrder = cc.Clause.ClauseOrder,
                                                ClauseCategory = new ClauseCategory
                                                {
                                                    ClauseCategoryID = cc.Clause.ClauseCategory.ClauseCategoryID,
                                                    Name = cc.Clause.ClauseCategory.Name,
                                                    Description = cc.Clause.ClauseCategory.Description,
                                                    Order = cc.Clause.ClauseCategory.Order
                                                }
                                            }).ToList()
                                        }).FirstOrDefaultAsync();

            return contractWithClauses;
        }
    }
}

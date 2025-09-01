using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.Repository.Interfaces;
using contractdigitalisation_api.ViewModels;
using Microsoft.EntityFrameworkCore;

namespace contractdigitalisation_api.Repository
{
    public class StatusRepository(ContractManagementContext context) : IStatusRepository
    {
        private readonly ContractManagementContext _context = context;

        public async Task<Status> CreateStatusAsync(StatusDTO newStatus)
        {
            Status status = new()
            {
                Name = newStatus.Name,
                Description = newStatus.Description,
            };

            await _context.Status.AddAsync(status);
            await _context.SaveChangesAsync();

            return status;
        }

        public async Task<List<StatusViewModel>> GetStatusAsync()
        {
            var statuses = await _context.Status.ToListAsync();
            List<StatusViewModel> statusVM = [];

            foreach (var status in statuses)
            {
                StatusViewModel newStatus = new()
                {
                    StatusID = status.StatusID,
                    Name = status.Name,
                    Description = status.Description
                };
                statusVM.Add(newStatus);
            }
            return statusVM;
        }
    }
}

using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.ViewModels;

namespace contractdigitalisation_api.Repository.Interfaces
{
    public interface IStatusRepository
    {
        Task<List<StatusViewModel>> GetStatusAsync();
        Task<Status> CreateStatusAsync(StatusDTO status);
    }
}

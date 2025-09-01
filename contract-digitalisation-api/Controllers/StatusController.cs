using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.Repository.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace contractdigitalisation_api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StatusController(IStatusRepository statusRepository) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<List<Status>>> GetStatuses()
        {
            try
            {
                var statuses = await statusRepository.GetStatusAsync();
                if (statuses == null)
                {
                    return NotFound("Not found");
                }
                return Ok(statuses);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex);
            }
        }

        [HttpPost]
        public async Task<ActionResult<Status>> CreateStatus(StatusDTO contract)
        {
            try
            {
                var result = await statusRepository.CreateStatusAsync(contract);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex);
            }
        }
    }
}

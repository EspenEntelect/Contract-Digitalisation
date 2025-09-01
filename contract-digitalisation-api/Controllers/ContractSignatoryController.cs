using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.Repository.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace contractdigitalisation_api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContractSignatoryController(IContractSignatoryRepository contractsignatoryRepository) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<List<ContractSignatory>>> GetContractSignatories(int contractID)
        {
            try
            {
                var contractsignatorys = await contractsignatoryRepository.GetContractSignatoriesAsync(contractID);
                if (contractsignatorys == null)
                {
                    return NotFound("Not found");
                }
                return Ok(contractsignatorys);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex);
            }
        }

        [HttpPost]
        public async Task<ActionResult<ContractSignatory>> CreateContractSignatory(ContractSignatoryDTO contractsignatory)
        {
            try
            {
                var result = await contractsignatoryRepository.CreateContractSignatoryAsync(contractsignatory);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex);
            }
        }
    }
}

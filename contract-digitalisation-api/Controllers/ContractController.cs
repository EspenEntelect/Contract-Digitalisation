using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.Repository.Interfaces;
using contractdigitalisation_api.ViewModels;
using Microsoft.AspNetCore.Mvc;

namespace contractdigitalisation_api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContractController(IContractRepository contractRepository) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<ContractsViewModel>> GetContracts(string? searchString, string? status, string? counterParty, string? ccbaRepresentative, int pageNumber = 1, int pageSize = 10)
        {
            try
            {
                var contracts = await contractRepository.GetContractsAsync(searchString, status, counterParty, ccbaRepresentative, pageNumber, pageSize);
                if (contracts == null)
                {
                    return NotFound("Not found");
                }
                return Ok(contracts);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex);
            }
        }

        [HttpGet]
        [Route("GetByid")]
        public async Task<ActionResult<ContractViewModel>> GetContractsById(string contractIdentifier)
        {
            try
            {
                var contract = await contractRepository.GetContractByIdAsync(contractIdentifier);
                if (contract == null)
                {
                    return NotFound("Not found");
                }
                return Ok(contract);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex);
            }
        }

        [HttpPost]
        public async Task<ActionResult<Contract>> CreateContract(ContractDTO contract)
        {
            try
            {
                var result = await contractRepository.CreateContractAsync(contract);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex);
            }
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Contract>> UpdateContract(int id, ContractDTO contract)
        {
            try
            {
                var result = await contractRepository.UpdateContractAsync(id, contract);

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex.Message);
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteContract(int id)
        {
            try
            {
                await contractRepository.DeleteContractAsync(id);

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, "an error occured " + ex.Message);
            }
        }
    }
}

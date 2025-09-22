using BummashTest.src.model;
using BummashTest.src.service;
using Microsoft.AspNetCore.Mvc;

namespace BummashTest.src.controller;

[ApiController]
[Route("api")]
public class ForgingsCalculationController : ControllerBase
{
    private readonly ForgingCalculationService _service;
    private readonly ILogger<ForgingsCalculationController> _logger;
    public ForgingsCalculationController(ForgingCalculationService service, ILogger<ForgingsCalculationController> logger)
    {
        _service = service;
        _logger = logger;
    }

    [HttpPost("calculate")]
    public IActionResult Calculate([FromBody]DataDto dataDto)
    {
        try { 
            dataDto.Validate();
            return Ok(_service.Calculate(dataDto));
        }
        catch(Exception ex)
        {
            return BadRequest(ex.Message); 
        }
    }

}

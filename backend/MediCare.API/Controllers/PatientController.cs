using MediCare.Application.DTOs.Patient;
using MediCare.Application.Interfaces.Patient;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class PatientController : ControllerBase
{
    private readonly IPatientService _patientService;

    public PatientController(
        IPatientService patientService)
    {
        _patientService = patientService;
    }

    // GET: api/Patient
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _patientService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/Patient/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _patientService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/Patient
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreatePatientDto dto)
    {
        var result = await _patientService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/Patient/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdatePatientDto dto)
    {
        var result = await _patientService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/Patient/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _patientService.DeleteAsync(id);

        return Ok(result);
    }
}
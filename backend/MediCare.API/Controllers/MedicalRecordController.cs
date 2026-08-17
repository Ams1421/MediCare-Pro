using MediCare.Application.DTOs.MedicalRecord;
using MediCare.Application.Interfaces.MedicalRecord;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class MedicalRecordController : ControllerBase
{
    private readonly IMedicalRecordService _medicalRecordService;

    public MedicalRecordController(
        IMedicalRecordService medicalRecordService)
    {
        _medicalRecordService = medicalRecordService;
    }

    // GET: api/MedicalRecord
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _medicalRecordService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/MedicalRecord/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _medicalRecordService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/MedicalRecord
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateMedicalRecordDto dto)
    {
        var result = await _medicalRecordService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/MedicalRecord/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateMedicalRecordDto dto)
    {
        var result = await _medicalRecordService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/MedicalRecord/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _medicalRecordService.DeleteAsync(id);

        return Ok(result);
    }
}
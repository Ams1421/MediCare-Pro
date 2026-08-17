using MediCare.Application.DTOs.Doctor;
using MediCare.Application.Interfaces.Doctor;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class DoctorController : ControllerBase
{
    private readonly IDoctorService _doctorService;

    public DoctorController(
        IDoctorService doctorService)
    {
        _doctorService = doctorService;
    }

    // GET: api/Doctor
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _doctorService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/Doctor/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _doctorService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/Doctor
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateDoctorDto dto)
    {
        var result = await _doctorService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/Doctor/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateDoctorDto dto)
    {
        var result = await _doctorService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/Doctor/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _doctorService.DeleteAsync(id);

        return Ok(result);
    }
}
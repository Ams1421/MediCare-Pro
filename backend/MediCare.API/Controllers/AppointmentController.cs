using MediCare.Application.DTOs.Appointment;
using MediCare.Application.Interfaces.Appointment;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class AppointmentController : ControllerBase
{
    private readonly IAppointmentService _appointmentService;

    public AppointmentController(
        IAppointmentService appointmentService)
    {
        _appointmentService = appointmentService;
    }

    // GET: api/Appointment
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _appointmentService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/Appointment/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _appointmentService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/Appointment
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateAppointmentDto dto)
    {
        var result = await _appointmentService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/Appointment/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateAppointmentDto dto)
    {
        var result = await _appointmentService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/Appointment/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _appointmentService.DeleteAsync(id);

        return Ok(result);
    }
}
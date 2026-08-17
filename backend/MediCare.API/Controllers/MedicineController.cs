using MediCare.Application.DTOs.Medicine;
using MediCare.Application.Interfaces.Medicine;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class MedicineController : ControllerBase
{
    private readonly IMedicineService _medicineService;

    public MedicineController(
        IMedicineService medicineService)
    {
        _medicineService = medicineService;
    }

    // GET: api/Medicine
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _medicineService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/Medicine/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _medicineService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/Medicine
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateMedicineDto dto)
    {
        var result = await _medicineService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/Medicine/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateMedicineDto dto)
    {
        var result = await _medicineService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/Medicine/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _medicineService.DeleteAsync(id);

        return Ok(result);
    }
}
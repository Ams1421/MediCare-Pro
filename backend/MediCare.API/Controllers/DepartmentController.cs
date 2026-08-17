using MediCare.Application.DTOs.Department;
using MediCare.Application.Interfaces.Department;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class DepartmentController : ControllerBase
{
    private readonly IDepartmentService _departmentService;

    public DepartmentController(
        IDepartmentService departmentService)
    {
        _departmentService = departmentService;
    }

    // GET: api/Department
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _departmentService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/Department/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _departmentService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/Department
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateDepartmentDto dto)
    {
        var result = await _departmentService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/Department/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateDepartmentDto dto)
    {
        var result = await _departmentService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/Department/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _departmentService.DeleteAsync(id);

        return Ok(result);
    }
}
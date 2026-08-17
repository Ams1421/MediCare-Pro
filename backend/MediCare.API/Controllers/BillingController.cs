using MediCare.Application.DTOs.Billing;
using MediCare.Application.Interfaces.Billing;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class BillingController : ControllerBase
{
    private readonly IBillingService _billingService;

    public BillingController(
        IBillingService billingService)
    {
        _billingService = billingService;
    }

    // GET: api/Billing
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _billingService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/Billing/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _billingService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/Billing
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateBillingDto dto)
    {
        var result = await _billingService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/Billing/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateBillingDto dto)
    {
        var result = await _billingService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/Billing/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _billingService.DeleteAsync(id);

        return Ok(result);
    }
}
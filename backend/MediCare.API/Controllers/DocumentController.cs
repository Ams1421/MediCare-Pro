using MediCare.Application.DTOs.Document;
using MediCare.Application.Interfaces.Document;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MediCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class DocumentController : ControllerBase
{
    private readonly IDocumentService _documentService;

    public DocumentController(
        IDocumentService documentService)
    {
        _documentService = documentService;
    }

    // GET: api/Document
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _documentService.GetAllAsync();

        return Ok(result);
    }

    // GET: api/Document/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _documentService.GetByIdAsync(id);

        return Ok(result);
    }

    // POST: api/Document
    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateDocumentDto dto)
    {
        var result = await _documentService.CreateAsync(dto);

        return Ok(result);
    }

    // PUT: api/Document/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateDocumentDto dto)
    {
        var result = await _documentService.UpdateAsync(id, dto);

        return Ok(result);
    }

    // DELETE: api/Document/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _documentService.DeleteAsync(id);

        return Ok(result);
    }
}
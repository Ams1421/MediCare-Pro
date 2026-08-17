using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Document;

namespace MediCare.Application.Interfaces.Document;

public interface IDocumentService
{
    Task<Result<IEnumerable<DocumentDto>>> GetAllAsync();

    Task<Result<DocumentDto>> GetByIdAsync(Guid id);

    Task<Result<DocumentDto>> CreateAsync(CreateDocumentDto dto);

    Task<Result<DocumentDto>> UpdateAsync(Guid id, UpdateDocumentDto dto);

    Task<Result> DeleteAsync(Guid id);
}
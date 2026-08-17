using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Document;
using MediCare.Application.Interfaces.Document;
using MediCare.Application.Interfaces.Repositories;
using DocumentEntity = MediCare.Domain.Entities.Document;
using MediCare.Domain.Entities;

namespace MediCare.Application.Services.Document;

public sealed class DocumentService : IDocumentService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public DocumentService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<IEnumerable<DocumentDto>>> GetAllAsync()
    {
        var documents = await _unitOfWork
            .Documents
            .GetAllAsync();

        var result = new List<DocumentDto>();

        foreach (var document in documents)
        {
            var patient = await _unitOfWork
                .Patients
                .GetByIdAsync(document.PatientId);

            if (patient != null)
            {
                document.Patient = patient;
            }

            result.Add(_mapper.Map<DocumentDto>(document));
        }

        return Result<IEnumerable<DocumentDto>>
            .Success(result);
    }

    public async Task<Result<DocumentDto>> GetByIdAsync(Guid id)
    {
        var document = await _unitOfWork
            .Documents
            .GetByIdAsync(id);

        if (document == null)
        {
            return Result<DocumentDto>
                .Failure("Document not found.");
        }

        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(document.PatientId);

        if (patient != null)
        {
            document.Patient = patient;
        }

        var result = _mapper.Map<DocumentDto>(document);

        return Result<DocumentDto>
            .Success(result);
    }

    public async Task<Result<DocumentDto>> CreateAsync(
        CreateDocumentDto dto)
    {
        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(dto.PatientId);

        if (patient == null)
        {
            return Result<DocumentDto>
                .Failure("Patient not found.");
        }

        var document = _mapper.Map<DocumentEntity>(dto);

        document.Patient = patient;

        await _unitOfWork
            .Documents
            .AddAsync(document);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<DocumentDto>(document);

        return Result<DocumentDto>
            .Success(
                result,
                "Document created successfully.");
    }

    public async Task<Result<DocumentDto>> UpdateAsync(
Guid id,
UpdateDocumentDto dto)
    {
        var document = await _unitOfWork
            .Documents
            .GetByIdAsync(id);

        if (document == null)
        {
            return Result<DocumentDto>
                .Failure("Document not found.");
        }

        if (dto.PatientId != Guid.Empty)
        {
            var patient = await _unitOfWork
                .Patients
                .GetByIdAsync(dto.PatientId);

            if (patient == null)
            {
                return Result<DocumentDto>
                    .Failure("Patient not found.");
            }

            _mapper.Map(dto, document);

            document.Patient = patient;
        }
        else
        {
            _mapper.Map(dto, document);

            var patient = await _unitOfWork
                .Patients
                .GetByIdAsync(document.PatientId);

            if (patient != null)
            {
                document.Patient = patient;
            }
        }

        _unitOfWork
            .Documents
            .Update(document);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<DocumentDto>(document);

        return Result<DocumentDto>
            .Success(
                result,
                "Document updated successfully.");
    }

    public async Task<Result> DeleteAsync(Guid id)
    {
        var document = await _unitOfWork
            .Documents
            .GetByIdAsync(id);

        if (document == null)
        {
            return Result.Failure(
                "Document not found.");
        }

        // Actual database delete
        _unitOfWork
            .Documents
            .Delete(document);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Document deleted successfully.");
    }
}
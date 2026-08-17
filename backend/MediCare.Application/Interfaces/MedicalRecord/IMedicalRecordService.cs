using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.MedicalRecord;

namespace MediCare.Application.Interfaces.MedicalRecord;

public interface IMedicalRecordService
{
    Task<Result<IEnumerable<MedicalRecordDto>>> GetAllAsync();

    Task<Result<MedicalRecordDto>> GetByIdAsync(Guid id);

    Task<Result<MedicalRecordDto>> CreateAsync(CreateMedicalRecordDto dto);

    Task<Result<MedicalRecordDto>> UpdateAsync(Guid id, UpdateMedicalRecordDto dto);

    Task<Result> DeleteAsync(Guid id);
}
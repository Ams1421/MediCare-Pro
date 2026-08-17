using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Patient;

namespace MediCare.Application.Interfaces.Patient;

public interface IPatientService
{
    Task<Result<IEnumerable<PatientDto>>> GetAllAsync();

    Task<Result<PatientDto>> GetByIdAsync(Guid id);

    Task<Result<PatientDto>> CreateAsync(CreatePatientDto dto);

    Task<Result<PatientDto>> UpdateAsync(Guid id, UpdatePatientDto dto);

    Task<Result> DeleteAsync(Guid id);
}
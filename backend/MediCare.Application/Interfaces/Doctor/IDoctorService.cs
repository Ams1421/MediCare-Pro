using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Doctor;

namespace MediCare.Application.Interfaces.Doctor;

public interface IDoctorService
{
    Task<Result<IEnumerable<DoctorDto>>> GetAllAsync();

    Task<Result<DoctorDto>> GetByIdAsync(Guid id);

    Task<Result<DoctorDto>> CreateAsync(CreateDoctorDto dto);

    Task<Result<DoctorDto>> UpdateAsync(Guid id, UpdateDoctorDto dto);

    Task<Result> DeleteAsync(Guid id);
}
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Medicine;

namespace MediCare.Application.Interfaces.Medicine;

public interface IMedicineService
{
    Task<Result<IEnumerable<MedicineDto>>> GetAllAsync();

    Task<Result<MedicineDto>> GetByIdAsync(Guid id);

    Task<Result<MedicineDto>> CreateAsync(CreateMedicineDto dto);

    Task<Result<MedicineDto>> UpdateAsync(Guid id, UpdateMedicineDto dto);

    Task<Result> DeleteAsync(Guid id);
}
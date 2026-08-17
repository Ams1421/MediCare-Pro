using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Department;

namespace MediCare.Application.Interfaces.Department;

public interface IDepartmentService
{
    Task<Result<IEnumerable<DepartmentDto>>> GetAllAsync();

    Task<Result<DepartmentDto>> GetByIdAsync(Guid id);

    Task<Result<DepartmentDto>> CreateAsync(CreateDepartmentDto dto);

    Task<Result<DepartmentDto>> UpdateAsync(Guid id, UpdateDepartmentDto dto);

    Task<Result> DeleteAsync(Guid id);
}
using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Department;
using MediCare.Application.Interfaces.Department;
using MediCare.Application.Interfaces.Repositories;
using DepartmentEntity = MediCare.Domain.Entities.Department;
using MediCare.Domain.Entities;

namespace MediCare.Application.Services.Department;

public sealed class DepartmentService : IDepartmentService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public DepartmentService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<IEnumerable<DepartmentDto>>> GetAllAsync()
    {
        var departments = await _unitOfWork
            .Departments
            .GetAllAsync();

        var result = _mapper.Map<IEnumerable<DepartmentDto>>(departments);

        return Result<IEnumerable<DepartmentDto>>
            .Success(result);
    }

    public async Task<Result<DepartmentDto>> GetByIdAsync(Guid id)
    {
        var department = await _unitOfWork
            .Departments
            .GetByIdAsync(id);

        if (department is null)
        {
            return Result<DepartmentDto>
                .Failure("Department not found.");
        }

        var result = _mapper.Map<DepartmentDto>(department);

        return Result<DepartmentDto>
            .Success(result);
    }

        public async Task<Result<DepartmentDto>> CreateAsync(
        CreateDepartmentDto dto)
    {
        var exists = await _unitOfWork
            .Departments
            .ExistsAsync(x => x.Name.ToLower() == dto.Name.ToLower());

        if (exists)
        {
            return Result<DepartmentDto>
                .Failure("Department already exists.");
        }

        var department = _mapper.Map<DepartmentEntity>(dto);

        await _unitOfWork
            .Departments
            .AddAsync(department);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<DepartmentDto>(department);

        return Result<DepartmentDto>
            .Success(result, "Department created successfully.");
    }

    public async Task<Result<DepartmentDto>> UpdateAsync(
        Guid id,
        UpdateDepartmentDto dto)
    {
        var department = await _unitOfWork
            .Departments
            .GetByIdAsync(id);

        if (department == null)
        {
            return Result<DepartmentDto>
                .Failure("Department not found.");
        }

        var exists = await _unitOfWork
            .Departments
            .ExistsAsync(x =>
                x.Name.ToLower() == dto.Name.ToLower() &&
                x.Id != id);

        if (exists)
        {
            return Result<DepartmentDto>
                .Failure("Department name already exists.");
        }

        department.Name = dto.Name;
        department.Description = dto.Description;

        _unitOfWork
            .Departments
            .Update(department);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<DepartmentDto>(department);

        return Result<DepartmentDto>
            .Success(result, "Department updated successfully.");
    }

    public async Task<Result> DeleteAsync(Guid id)
    {
        var department = await _unitOfWork
            .Departments
            .GetByIdAsync(id);

        if (department == null)
        {
            return Result.Failure("Department not found.");
        }

        var hasDoctors = await _unitOfWork
            .Doctors
            .ExistsAsync(d => d.DepartmentId == id);

        if (hasDoctors)
        {
            return Result.Failure(
                "Cannot delete department because doctors are assigned to it.");
        }

        _unitOfWork
            .Departments
            .Delete(department);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Department deleted successfully.");
    }
}
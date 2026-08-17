using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Doctor;
using MediCare.Application.Interfaces.Doctor;
using MediCare.Application.Interfaces.Repositories;
using DoctorEntity = MediCare.Domain.Entities.Doctor;
using MediCare.Application.Specifications.Doctors;
using DepartmentEntity = MediCare.Domain.Entities.Department;
using MediCare.Domain.Entities;

namespace MediCare.Application.Services.Doctor;

public sealed class DoctorService : IDoctorService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public DoctorService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<IEnumerable<DoctorDto>>> GetAllAsync()
    {
        var specification = new DoctorsWithDepartmentSpecification();
        var doctors = await _unitOfWork
            .Doctors
            .ListAsync(specification);

        var result = _mapper.Map<IEnumerable<DoctorDto>>(doctors);

        return Result<IEnumerable<DoctorDto>>
            .Success(result);
    }

    public async Task<Result<DoctorDto>> GetByIdAsync(Guid id)
    {
        var specification =
            new DoctorsWithDepartmentSpecification(id);

        var doctor = await _unitOfWork
            .Doctors
            .GetEntityWithSpecificationAsync(specification);

        if (doctor == null)
        {
            return Result<DoctorDto>
                .Failure("Doctor not found.");
        }

        var result = _mapper.Map<DoctorDto>(doctor);

        return Result<DoctorDto>
            .Success(result);
    }

    public async Task<Result<DoctorDto>> CreateAsync(
        CreateDoctorDto dto)
    {
        var emailExists = await _unitOfWork
            .Doctors
            .ExistsAsync(x => x.Email == dto.Email);

        if (emailExists)
        {
            return Result<DoctorDto>
                .Failure("Doctor email already exists.");
        }

        var department = await _unitOfWork
            .Departments
            .GetByIdAsync(dto.DepartmentId);

        if (department == null)
        {
            return Result<DoctorDto>
                .Failure("Department not found.");
        }

        var doctor = _mapper.Map<DoctorEntity>(dto);

        await _unitOfWork
            .Doctors
            .AddAsync(doctor);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<DoctorDto>(doctor);

        return Result<DoctorDto>
            .Success(result, "Doctor created successfully.");
    }

    public async Task<Result<DoctorDto>> UpdateAsync(
Guid id,
UpdateDoctorDto dto)
    {
        var doctor = await _unitOfWork
            .Doctors
            .GetByIdAsync(id);

        if (doctor == null)
        {
            return Result<DoctorDto>
                .Failure("Doctor not found.");
        }

        var department = await _unitOfWork
            .Departments
            .GetByIdAsync(dto.DepartmentId);

        if (department == null)
        {
            return Result<DoctorDto>
                .Failure("Department not found.");
        }

        var emailExists = await _unitOfWork
            .Doctors
            .ExistsAsync(x =>
                x.Email == dto.Email &&
                x.Id != id);

        if (emailExists)
        {
            return Result<DoctorDto>
                .Failure("Doctor email already exists.");
        }

        // Map only editable properties.
        _mapper.Map(dto, doctor);

        // Make absolutely sure the primary key remains unchanged.
        doctor.Id = id;

        _unitOfWork
            .Doctors
            .Update(doctor);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<DoctorDto>(doctor);

        return Result<DoctorDto>
            .Success(
                result,
                "Doctor updated successfully.");
    }

    public async Task<Result> DeleteAsync(Guid id)
    {
        var doctor = await _unitOfWork
            .Doctors
            .GetByIdAsync(id);

        if (doctor == null)
        {
            return Result.Failure("Doctor not found.");
        }

        var hasAppointments = await _unitOfWork
            .Appointments
            .ExistsAsync(a => a.DoctorId == id);

        if (hasAppointments)
        {
            return Result.Failure(
                "Cannot delete doctor because appointments exist.");
        }

        _unitOfWork
            .Doctors
            .Delete(doctor);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Doctor deleted successfully.");
    }
}
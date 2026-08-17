using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Patient;
using MediCare.Application.Interfaces.Patient;
using PatientEntity = MediCare.Domain.Entities.Patient;
using MediCare.Application.Interfaces.Repositories;
using MediCare.Domain.Entities;

namespace MediCare.Application.Services.Patient;

public sealed class PatientService : IPatientService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public PatientService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<IEnumerable<PatientDto>>> GetAllAsync()
    {
        var patients = await _unitOfWork
            .Patients
            .GetAllAsync();

        var result = _mapper.Map<IEnumerable<PatientDto>>(patients);

        return Result<IEnumerable<PatientDto>>
            .Success(result);
    }

    public async Task<Result<PatientDto>> GetByIdAsync(Guid id)
    {
        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(id);

        if (patient == null)
        {
            return Result<PatientDto>
                .Failure("Patient not found.");
        }

        var result = _mapper.Map<PatientDto>(patient);

        return Result<PatientDto>
            .Success(result);
    }

    public async Task<Result<PatientDto>> CreateAsync(
        CreatePatientDto dto)
    {
        var emailExists = await _unitOfWork
            .Patients
            .ExistsAsync(x =>
                x.Email == dto.Email);

        if (emailExists)
        {
            return Result<PatientDto>
                .Failure("Patient email already exists.");
        }

        var patient = _mapper.Map<PatientEntity>(dto);

        await _unitOfWork
            .Patients
            .AddAsync(patient);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<PatientDto>(patient);

        return Result<PatientDto>
            .Success(
                result,
                "Patient created successfully.");
    }

        public async Task<Result<PatientDto>> UpdateAsync(
        Guid id,
        UpdatePatientDto dto)
    {
        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(id);

        if (patient == null)
        {
            return Result<PatientDto>
                .Failure("Patient not found.");
        }

        var emailExists = await _unitOfWork
            .Patients
            .ExistsAsync(x =>
                x.Email == dto.Email &&
                x.Id != id);

        if (emailExists)
        {
            return Result<PatientDto>
                .Failure("Patient email already exists.");
        }

        _mapper.Map(dto, patient);

        _unitOfWork
            .Patients
            .Update(patient);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<PatientDto>(patient);

        return Result<PatientDto>
            .Success(
                result,
                "Patient updated successfully.");
    }

    public async Task<Result> DeleteAsync(Guid id)
    {
        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(id);

        if (patient == null)
        {
            return Result.Failure("Patient not found.");
        }

        var hasAppointments = await _unitOfWork
            .Appointments
            .ExistsAsync(a => a.PatientId == id);

        if (hasAppointments)
        {
            return Result.Failure(
                "Cannot delete patient because appointments exist.");
        }

        var hasMedicalRecords = await _unitOfWork
            .MedicalRecords
            .ExistsAsync(m => m.PatientId == id);

        if (hasMedicalRecords)
        {
            return Result.Failure(
                "Cannot delete patient because medical records exist.");
        }

        // Hard delete
        _unitOfWork
            .Patients
            .Delete(patient);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Patient deleted successfully.");
    }
}
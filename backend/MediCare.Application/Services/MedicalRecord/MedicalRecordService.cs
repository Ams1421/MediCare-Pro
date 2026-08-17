using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.MedicalRecord;
using MediCare.Application.Interfaces.MedicalRecord;
using MediCare.Application.Interfaces.Repositories;
using MediCare.Application.Specifications.MedicalRecords;
using MedicalRecordEntity = MediCare.Domain.Entities.MedicalRecord;

namespace MediCare.Application.Services.MedicalRecord;

public sealed class MedicalRecordService : IMedicalRecordService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public MedicalRecordService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<IEnumerable<MedicalRecordDto>>> GetAllAsync()
    {
        var specification =
            new MedicalRecordWithDetailsSpecification();

        var records = await _unitOfWork
            .MedicalRecords
            .ListAsync(specification);

        var result = _mapper
            .Map<IEnumerable<MedicalRecordDto>>(records);

        return Result<IEnumerable<MedicalRecordDto>>
            .Success(result);
    }

    public async Task<Result<MedicalRecordDto>> GetByIdAsync(Guid id)
    {
        var specification =
            new MedicalRecordWithDetailsSpecification(id);

        var record = await _unitOfWork
            .MedicalRecords
            .GetEntityWithSpecificationAsync(specification);

        if (record == null)
        {
            return Result<MedicalRecordDto>
                .Failure("Medical record not found.");
        }

        var result = _mapper.Map<MedicalRecordDto>(record);

        return Result<MedicalRecordDto>
            .Success(result);
    }

    public async Task<Result<MedicalRecordDto>> CreateAsync(
        CreateMedicalRecordDto dto)
    {
        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(dto.PatientId);

        if (patient == null)
        {
            return Result<MedicalRecordDto>
                .Failure("Patient not found.");
        }

        var doctor = await _unitOfWork
            .Doctors
            .GetByIdAsync(dto.DoctorId);

        if (doctor == null)
        {
            return Result<MedicalRecordDto>
                .Failure("Doctor not found.");
        }

        var record = _mapper.Map<MedicalRecordEntity>(dto);

        await _unitOfWork
            .MedicalRecords
            .AddAsync(record);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<MedicalRecordDto>(record);

        return Result<MedicalRecordDto>
            .Success(
                result,
                "Medical record created successfully.");
    }

        public async Task<Result<MedicalRecordDto>> UpdateAsync(
        Guid id,
        UpdateMedicalRecordDto dto)
    {
        var record = await _unitOfWork
            .MedicalRecords
            .GetByIdAsync(id);

        if (record == null)
        {
            return Result<MedicalRecordDto>
                .Failure("Medical record not found.");
        }

        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(dto.PatientId);

        if (patient == null)
        {
            return Result<MedicalRecordDto>
                .Failure("Patient not found.");
        }

        var doctor = await _unitOfWork
            .Doctors
            .GetByIdAsync(dto.DoctorId);

        if (doctor == null)
        {
            return Result<MedicalRecordDto>
                .Failure("Doctor not found.");
        }

        _mapper.Map(dto, record);

        _unitOfWork
            .MedicalRecords
            .Update(record);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<MedicalRecordDto>(record);

        return Result<MedicalRecordDto>
            .Success(
                result,
                "Medical record updated successfully.");
    }

    public async Task<Result> DeleteAsync(Guid id)
    {
        var record = await _unitOfWork
            .MedicalRecords
            .GetByIdAsync(id);

        if (record == null)
        {
            return Result.Failure(
                "Medical record not found.");
        }

        // Actual database delete
        _unitOfWork
            .MedicalRecords
            .Delete(record);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Medical record deleted successfully.");
    }
}
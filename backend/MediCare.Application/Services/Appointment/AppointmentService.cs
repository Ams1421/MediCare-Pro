using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Appointment;
using MediCare.Application.Interfaces.Appointment;
using MediCare.Application.Interfaces.Repositories;
using MediCare.Application.Specifications.Appointments;
using MediCare.Domain.Enums;
using AppointmentEntity = MediCare.Domain.Entities.Appointment;

namespace MediCare.Application.Services.Appointment;

public sealed class AppointmentService : IAppointmentService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public AppointmentService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    // =====================================================
    // GET ALL
    // =====================================================

    public async Task<Result<IEnumerable<AppointmentDto>>> GetAllAsync()
    {
        var specification =
            new AppointmentWithDetailsSpecification();

        var appointments = await _unitOfWork
            .Appointments
            .ListAsync(specification);

        var result =
            _mapper.Map<IEnumerable<AppointmentDto>>(appointments);

        return Result<IEnumerable<AppointmentDto>>
            .Success(result);
    }

    // =====================================================
    // GET BY ID
    // =====================================================

    public async Task<Result<AppointmentDto>> GetByIdAsync(Guid id)
    {
        var specification =
            new AppointmentWithDetailsSpecification(id);

        var appointment = await _unitOfWork
            .Appointments
            .GetEntityWithSpecificationAsync(specification);

        if (appointment == null)
        {
            return Result<AppointmentDto>
                .Failure("Appointment not found.");
        }

        var result =
            _mapper.Map<AppointmentDto>(appointment);

        return Result<AppointmentDto>
            .Success(result);
    }

    // =====================================================
    // CREATE
    // =====================================================

    public async Task<Result<AppointmentDto>> CreateAsync(
        CreateAppointmentDto dto)
    {
        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(dto.PatientId);

        if (patient == null)
        {
            return Result<AppointmentDto>
                .Failure("Patient not found.");
        }

        var doctor = await _unitOfWork
            .Doctors
            .GetByIdAsync(dto.DoctorId);

        if (doctor == null)
        {
            return Result<AppointmentDto>
                .Failure("Doctor not found.");
        }

        var duplicateAppointment =
            await _unitOfWork
                .Appointments
                .ExistsAsync(a =>
                    a.DoctorId == dto.DoctorId &&
                    a.AppointmentDate == dto.AppointmentDate);

        if (duplicateAppointment)
        {
            return Result<AppointmentDto>
                .Failure(
                    "An appointment already exists for the selected doctor at this time.");
        }

        var appointment =
            _mapper.Map<AppointmentEntity>(dto);

        await _unitOfWork
            .Appointments
            .AddAsync(appointment);

        await _unitOfWork
            .SaveChangesAsync();

        var result =
            _mapper.Map<AppointmentDto>(appointment);

        return Result<AppointmentDto>
            .Success(
                result,
                "Appointment created successfully.");
    }

    // =====================================================
    // UPDATE
    // =====================================================

    public async Task<Result<AppointmentDto>> UpdateAsync(
        Guid id,
        UpdateAppointmentDto dto)
    {
        var appointment = await _unitOfWork
            .Appointments
            .GetByIdAsync(id);

        if (appointment == null)
        {
            return Result<AppointmentDto>
                .Failure("Appointment not found.");
        }

        var patient = await _unitOfWork
            .Patients
            .GetByIdAsync(dto.PatientId);

        if (patient == null)
        {
            return Result<AppointmentDto>
                .Failure("Patient not found.");
        }

        var doctor = await _unitOfWork
            .Doctors
            .GetByIdAsync(dto.DoctorId);

        if (doctor == null)
        {
            return Result<AppointmentDto>
                .Failure("Doctor not found.");
        }

        var duplicateAppointment =
            await _unitOfWork
                .Appointments
                .ExistsAsync(a =>
                    a.Id != id &&
                    a.DoctorId == dto.DoctorId &&
                    a.AppointmentDate == dto.AppointmentDate);

        if (duplicateAppointment)
        {
            return Result<AppointmentDto>
                .Failure(
                    "Another appointment already exists for the selected doctor at this time.");
        }

        // Update fields manually
        appointment.PatientId = dto.PatientId;
        appointment.DoctorId = dto.DoctorId;
        appointment.AppointmentDate = dto.AppointmentDate;
        appointment.Reason = dto.Reason;
        appointment.Symptoms = dto.Symptoms;
        appointment.Diagnosis = dto.Diagnosis;
        appointment.Prescription = dto.Prescription;
        appointment.Notes = dto.Notes;

        if (!string.IsNullOrWhiteSpace(dto.Status))
        {
            if (!Enum.TryParse<AppointmentStatus>(
                    dto.Status,
                    true,
                    out var status))
            {
                return Result<AppointmentDto>
                    .Failure("Invalid appointment status.");
            }

            appointment.Status = status;
        }

        _unitOfWork
            .Appointments
            .Update(appointment);

        await _unitOfWork
            .SaveChangesAsync();

        var result =
            _mapper.Map<AppointmentDto>(appointment);

        return Result<AppointmentDto>
            .Success(
                result,
                "Appointment updated successfully.");
    }

    // =====================================================
    // DELETE
    // =====================================================

    public async Task<Result> DeleteAsync(Guid id)
    {
        var appointment = await _unitOfWork
            .Appointments
            .GetByIdAsync(id);

        if (appointment == null)
        {
            return Result.Failure(
                "Appointment not found.");
        }

        var billingExists =
            await _unitOfWork
                .Billings
                .ExistsAsync(b =>
                    b.AppointmentId == id);

        if (billingExists)
        {
            return Result.Failure(
                "Cannot delete appointment because a billing record exists.");
        }

        _unitOfWork
            .Appointments
            .Delete(appointment);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Appointment deleted successfully.");
    }
}
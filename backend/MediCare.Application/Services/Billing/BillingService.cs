using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Billing;
using MediCare.Application.Interfaces.Billing;
using MediCare.Application.Interfaces.Repositories;
using MediCare.Domain.Enums;
using BillingEntity = MediCare.Domain.Entities.Billing;

namespace MediCare.Application.Services.Billing;

public sealed class BillingService : IBillingService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public BillingService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    // =====================================================
    // GET ALL
    // =====================================================

    public async Task<Result<IEnumerable<BillingDto>>> GetAllAsync()
    {
        var billings = await _unitOfWork
            .Billings
            .GetAllAsync();

        var result = _mapper.Map<IEnumerable<BillingDto>>(billings);

        return Result<IEnumerable<BillingDto>>
            .Success(result);
    }

    // =====================================================
    // GET BY ID
    // =====================================================

    public async Task<Result<BillingDto>> GetByIdAsync(Guid id)
    {
        var billing = await _unitOfWork
            .Billings
            .GetByIdAsync(id);

        if (billing == null)
        {
            return Result<BillingDto>
                .Failure("Billing record not found.");
        }

        var result = _mapper.Map<BillingDto>(billing);

        return Result<BillingDto>
            .Success(result);
    }

    // =====================================================
    // CREATE
    // =====================================================

    public async Task<Result<BillingDto>> CreateAsync(
        CreateBillingDto dto)
    {
        // -------------------------------------------------
        // Validate Appointment
        // -------------------------------------------------

        if (dto.AppointmentId == Guid.Empty)
        {
            return Result<BillingDto>
                .Failure("Appointment is required.");
        }

        // -------------------------------------------------
        // Validate Amount
        // -------------------------------------------------

        if (dto.Amount < 0)
        {
            return Result<BillingDto>
                .Failure("Amount cannot be negative.");
        }

        if (dto.PaidAmount < 0)
        {
            return Result<BillingDto>
                .Failure("Paid amount cannot be negative.");
        }

        if (dto.PaidAmount > dto.Amount)
        {
            return Result<BillingDto>
                .Failure(
                    "Paid amount cannot be greater than the total amount.");
        }

        // -------------------------------------------------
        // Find Appointment
        // -------------------------------------------------

        var appointment = await _unitOfWork
            .Appointments
            .GetByIdAsync(dto.AppointmentId);

        if (appointment == null)
        {
            return Result<BillingDto>
                .Failure("Appointment not found.");
        }

        // -------------------------------------------------
        // Check Existing Billing
        // -------------------------------------------------

        var existingBillings = await _unitOfWork
            .Billings
            .GetAllAsync();

        var billingAlreadyExists = existingBillings
            .Any(x => x.AppointmentId == dto.AppointmentId);

        if (billingAlreadyExists)
        {
            return Result<BillingDto>
                .Failure(
                    "A billing record already exists for this appointment.");
        }

        // -------------------------------------------------
        // Create Billing
        // -------------------------------------------------

        var billing = _mapper.Map<BillingEntity>(dto);

        billing.PatientId = appointment.PatientId;

        billing.ConsultationFee = dto.Amount;

        billing.PaidAmount = dto.PaidAmount;

        billing.PaymentDate =
            dto.PaidAmount > 0
                ? DateTime.UtcNow
                : null;

        billing.Status =
            dto.PaidAmount >= dto.Amount
                ? BillingStatus.Paid
                : BillingStatus.Pending;

        // -------------------------------------------------
        // Save
        // -------------------------------------------------

        await _unitOfWork
            .Billings
            .AddAsync(billing);

        await _unitOfWork
            .SaveChangesAsync();

        // -------------------------------------------------
        // Return
        // -------------------------------------------------

        var result = _mapper.Map<BillingDto>(billing);

        return Result<BillingDto>
            .Success(
                result,
                "Billing record created successfully.");
    }

    // =====================================================
    // UPDATE
    // =====================================================

    public async Task<Result<BillingDto>> UpdateAsync(
        Guid id,
        UpdateBillingDto dto)
    {
        // -------------------------------------------------
        // Find Existing Billing
        // -------------------------------------------------

        var billing = await _unitOfWork
            .Billings
            .GetByIdAsync(id);

        if (billing == null)
        {
            return Result<BillingDto>
                .Failure("Billing record not found.");
        }

        // -------------------------------------------------
        // Validate Appointment
        // -------------------------------------------------

        if (dto.AppointmentId == Guid.Empty)
        {
            return Result<BillingDto>
                .Failure("Appointment is required.");
        }

        var appointment = await _unitOfWork
            .Appointments
            .GetByIdAsync(dto.AppointmentId);

        if (appointment == null)
        {
            return Result<BillingDto>
                .Failure("Appointment not found.");
        }

        // -------------------------------------------------
        // Validate Amount
        // -------------------------------------------------

        if (dto.Amount < 0)
        {
            return Result<BillingDto>
                .Failure("Amount cannot be negative.");
        }

        if (dto.PaidAmount < 0)
        {
            return Result<BillingDto>
                .Failure("Paid amount cannot be negative.");
        }

        if (dto.PaidAmount > dto.Amount)
        {
            return Result<BillingDto>
                .Failure(
                    "Paid amount cannot be greater than the total amount.");
        }

        // -------------------------------------------------
        // Prevent Duplicate Appointment Billing
        // -------------------------------------------------

        if (dto.AppointmentId != billing.AppointmentId)
        {
            var existingBillings = await _unitOfWork
                .Billings
                .GetAllAsync();

            var appointmentAlreadyBilled =
                existingBillings.Any(x =>
                    x.AppointmentId == dto.AppointmentId &&
                    x.Id != billing.Id);

            if (appointmentAlreadyBilled)
            {
                return Result<BillingDto>
                    .Failure(
                        "A billing record already exists for the selected appointment.");
            }
        }

        // =================================================
        // IMPORTANT
        // Update existing entity manually.
        //
        // DO NOT use:
        // _mapper.Map(dto, billing)
        //
        // This prevents EF Core from attempting to change
        // Billing.Id.
        // =================================================

        billing.AppointmentId = dto.AppointmentId;

        billing.PatientId = appointment.PatientId;

        billing.ConsultationFee = dto.Amount;

        billing.PaidAmount = dto.PaidAmount;

        billing.PaymentMethod = dto.PaymentMethod;

        billing.Remarks = dto.Remarks;

        billing.PaymentDate =
            dto.PaidAmount > 0
                ? DateTime.UtcNow
                : null;

        billing.Status =
            dto.PaidAmount >= dto.Amount
                ? BillingStatus.Paid
                : BillingStatus.Pending;

        // -------------------------------------------------
        // Update
        // -------------------------------------------------

        _unitOfWork
            .Billings
            .Update(billing);

        await _unitOfWork
            .SaveChangesAsync();

        // -------------------------------------------------
        // Return
        // -------------------------------------------------

        var result = _mapper.Map<BillingDto>(billing);

        return Result<BillingDto>
            .Success(
                result,
                "Billing record updated successfully.");
    }

    // =====================================================
    // DELETE
    // =====================================================

    public async Task<Result> DeleteAsync(Guid id)
    {
        var billing = await _unitOfWork
            .Billings
            .GetByIdAsync(id);

        if (billing == null)
        {
            return Result.Failure(
                "Billing record not found.");
        }

        _unitOfWork
            .Billings
            .Delete(billing);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Billing record deleted successfully.");
    }
}
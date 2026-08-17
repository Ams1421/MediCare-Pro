using FluentValidation;
using MediCare.Application.DTOs.Appointment;
using MediCare.Domain.Enums;

namespace MediCare.Application.Validators.Appointment;

public sealed class UpdateAppointmentDtoValidator
    : AbstractValidator<UpdateAppointmentDto>
{
    public UpdateAppointmentDtoValidator()
    {
        RuleFor(x => x.PatientId)
            .NotEmpty()
            .WithMessage("Patient is required.");

        RuleFor(x => x.DoctorId)
            .NotEmpty()
            .WithMessage("Doctor is required.");

        RuleFor(x => x.AppointmentDate)
            .NotEmpty()
            .WithMessage("Appointment date is required.");

        RuleFor(x => x.Reason)
            .NotEmpty()
            .WithMessage("Reason is required.")
            .MaximumLength(500)
            .WithMessage("Reason cannot exceed 500 characters.");

        RuleFor(x => x.Symptoms)
            .MaximumLength(1000)
            .WithMessage("Symptoms cannot exceed 1000 characters.");

        RuleFor(x => x.Diagnosis)
            .MaximumLength(1000)
            .WithMessage("Diagnosis cannot exceed 1000 characters.");

        RuleFor(x => x.Prescription)
            .MaximumLength(1000)
            .WithMessage("Prescription cannot exceed 1000 characters.");

        RuleFor(x => x.Notes)
            .MaximumLength(1000)
            .WithMessage("Notes cannot exceed 1000 characters.");

        RuleFor(x => x.Status)
            .NotEmpty()
            .WithMessage("Appointment status is required.")
            .Must(BeValidStatus)
            .WithMessage(
                "Invalid appointment status. Valid values are Scheduled, Completed, Cancelled, or NoShow.");
    }

    private static bool BeValidStatus(string status)
    {
        return Enum.TryParse<AppointmentStatus>(
            status,
            true,
            out _);
    }
}
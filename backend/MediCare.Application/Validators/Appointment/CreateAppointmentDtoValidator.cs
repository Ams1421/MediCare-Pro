using FluentValidation;
using MediCare.Application.DTOs.Appointment;

namespace MediCare.Application.Validators.Appointment;

public sealed class CreateAppointmentDtoValidator
    : AbstractValidator<CreateAppointmentDto>
{
    public CreateAppointmentDtoValidator()
    {
        RuleFor(x => x.PatientId)
            .NotEmpty()
            .WithMessage("Patient is required.");

        RuleFor(x => x.DoctorId)
            .NotEmpty()
            .WithMessage("Doctor is required.");

        RuleFor(x => x.AppointmentDate)
            .GreaterThan(DateTime.UtcNow)
            .WithMessage("Appointment date must be in the future.");

        RuleFor(x => x.Reason)
            .NotEmpty()
            .WithMessage("Reason is required.")
            .MaximumLength(500)
            .WithMessage("Reason cannot exceed 500 characters.");

        RuleFor(x => x.Symptoms)
            .MaximumLength(1000)
            .WithMessage("Symptoms cannot exceed 1000 characters.");

        RuleFor(x => x.Notes)
            .MaximumLength(1000)
            .WithMessage("Notes cannot exceed 1000 characters.");
    }
}
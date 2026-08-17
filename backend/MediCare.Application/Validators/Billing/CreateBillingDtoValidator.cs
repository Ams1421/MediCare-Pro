using FluentValidation;
using MediCare.Application.DTOs.Billing;

namespace MediCare.Application.Validators.Billing;

public sealed class CreateBillingDtoValidator
    : AbstractValidator<CreateBillingDto>
{
    public CreateBillingDtoValidator()
    {
        RuleFor(x => x.AppointmentId)
            .NotEmpty()
            .WithMessage("Appointment is required.");

        RuleFor(x => x.Amount)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Amount cannot be negative.");

        RuleFor(x => x.PaidAmount)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Paid amount cannot be negative.");

        RuleFor(x => x.PaidAmount)
            .LessThanOrEqualTo(x => x.Amount)
            .WithMessage(
                "Paid amount cannot be greater than the total amount.");

        RuleFor(x => x.PaymentMethod)
            .MaximumLength(100);

        RuleFor(x => x.Remarks)
            .MaximumLength(500);
    }
}
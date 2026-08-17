using FluentValidation;
using MediCare.Application.DTOs.Medicine;

namespace MediCare.Application.Validators.Medicine;

public sealed class CreateMedicineDtoValidator
    : AbstractValidator<CreateMedicineDto>
{
    public CreateMedicineDtoValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(150);

        RuleFor(x => x.UnitPrice)
            .GreaterThanOrEqualTo(0);

        RuleFor(x => x.StockQuantity)
            .GreaterThanOrEqualTo(0);
    }
}
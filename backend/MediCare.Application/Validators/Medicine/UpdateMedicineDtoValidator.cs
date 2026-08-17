using FluentValidation;
using MediCare.Application.DTOs.Medicine;

namespace MediCare.Application.Validators.Medicine;

public sealed class UpdateMedicineDtoValidator
    : AbstractValidator<UpdateMedicineDto>
{
    public UpdateMedicineDtoValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

    }
}
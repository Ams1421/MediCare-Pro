using FluentValidation;
using MediCare.Application.DTOs.MedicalRecord;

namespace MediCare.Application.Validators.MedicalRecord;

public sealed class UpdateMedicalRecordDtoValidator
    : AbstractValidator<UpdateMedicalRecordDto>
{
    public UpdateMedicalRecordDtoValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

    }
}
using FluentValidation;
using MediCare.Application.DTOs.MedicalRecord;

namespace MediCare.Application.Validators.MedicalRecord;

public sealed class CreateMedicalRecordDtoValidator
    : AbstractValidator<CreateMedicalRecordDto>
{
    public CreateMedicalRecordDtoValidator()
    {
        RuleFor(x => x.PatientId)
            .NotEmpty();

        RuleFor(x => x.DoctorId)
            .NotEmpty();

        RuleFor(x => x.VisitDate)
            .NotEmpty();

        RuleFor(x => x.Diagnosis)
            .NotEmpty()
            .MaximumLength(1000);

        RuleFor(x => x.Treatment)
            .MaximumLength(2000);

        RuleFor(x => x.Prescription)
            .MaximumLength(2000);

        RuleFor(x => x.Notes)
            .MaximumLength(2000);
    }
}
using FluentValidation;
using MediCare.Application.DTOs.Doctor;

namespace MediCare.Application.Validators.Doctor;

public sealed class CreateDoctorDtoValidator
    : AbstractValidator<CreateDoctorDto>
{
    public CreateDoctorDtoValidator()
    {
        RuleFor(x => x.FirstName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.LastName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress();

        RuleFor(x => x.PhoneNumber)
            .MaximumLength(20);

        RuleFor(x => x.Specialization)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Gender)
            .NotEmpty();

        RuleFor(x => x.ConsultationFee)
            .GreaterThanOrEqualTo(0);

        RuleFor(x => x.ExperienceYears)
            .GreaterThanOrEqualTo(0);

        RuleFor(x => x.DepartmentId)
            .NotEmpty();
    }
}
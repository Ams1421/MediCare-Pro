using FluentValidation;
using MediCare.Application.DTOs.Doctor;

namespace MediCare.Application.Validators.Doctor;

public sealed class UpdateDoctorDtoValidator
    : AbstractValidator<UpdateDoctorDto>
{
    public UpdateDoctorDtoValidator()
    {;

        RuleFor(x => x.FirstName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.LastName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress();

        RuleFor(x => x.Specialization)
            .NotEmpty();

        RuleFor(x => x.DepartmentId)
            .NotEmpty();

        RuleFor(x => x.ConsultationFee)
            .GreaterThanOrEqualTo(0);
    }
}
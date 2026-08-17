using FluentValidation;
using MediCare.Application.DTOs.Department;

namespace MediCare.Application.Validators.Department;

public sealed class CreateDepartmentDtoValidator
    : AbstractValidator<CreateDepartmentDto>
{
    public CreateDepartmentDtoValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Description)
            .MaximumLength(500);
    }
}
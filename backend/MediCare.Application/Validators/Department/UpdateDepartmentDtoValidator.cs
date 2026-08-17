using FluentValidation;
using MediCare.Application.DTOs.Department;

namespace MediCare.Application.Validators.Department;

public sealed class UpdateDepartmentDtoValidator
    : AbstractValidator<UpdateDepartmentDto>
{
    public UpdateDepartmentDtoValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

    }
}
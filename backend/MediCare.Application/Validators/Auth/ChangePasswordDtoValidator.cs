using FluentValidation;
using MediCare.Application.DTOs.Auth;

namespace MediCare.Application.Validators.Auth;

public sealed class ChangePasswordDtoValidator
    : AbstractValidator<ChangePasswordDto>
{
    public ChangePasswordDtoValidator()
    {
        RuleFor(x => x.CurrentPassword)
            .NotEmpty();

        RuleFor(x => x.NewPassword)
            .NotEmpty()
            .MinimumLength(8);

        RuleFor(x => x.ConfirmPassword)
            .Equal(x => x.NewPassword);
    }
}
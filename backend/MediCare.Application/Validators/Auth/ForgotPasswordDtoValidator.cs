using FluentValidation;
using MediCare.Application.DTOs.Auth;

namespace MediCare.Application.Validators.Auth;

public sealed class ForgotPasswordDtoValidator
    : AbstractValidator<ForgotPasswordDto>
{
    public ForgotPasswordDtoValidator()
    {
        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress();
    }
}
using FluentValidation;
using MediCare.Application.DTOs.Document;

namespace MediCare.Application.Validators.Document;

public sealed class UpdateDocumentDtoValidator
    : AbstractValidator<UpdateDocumentDto>
{
    public UpdateDocumentDtoValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

    }
}
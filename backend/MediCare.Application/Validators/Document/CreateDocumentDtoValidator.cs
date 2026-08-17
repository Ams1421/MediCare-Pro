using FluentValidation;
using MediCare.Application.DTOs.Document;

namespace MediCare.Application.Validators.Document;

public sealed class CreateDocumentDtoValidator
    : AbstractValidator<CreateDocumentDto>
{
    public CreateDocumentDtoValidator()
    {
        RuleFor(x => x.PatientId)
            .NotEmpty();

        RuleFor(x => x.FileName)
            .NotEmpty()
            .MaximumLength(200);

        RuleFor(x => x.FileType)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.FilePath)
            .NotEmpty()
            .MaximumLength(500);
    }
}
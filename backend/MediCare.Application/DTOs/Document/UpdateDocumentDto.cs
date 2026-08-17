namespace MediCare.Application.DTOs.Document;

public sealed class UpdateDocumentDto
{
    public Guid Id { get; set; }

    public Guid PatientId { get; set; }

    public string FileName { get; set; } = string.Empty;

    public string FileType { get; set; } = string.Empty;

    public string FilePath { get; set; } = string.Empty;
}
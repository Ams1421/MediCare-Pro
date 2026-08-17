namespace MediCare.Application.DTOs.Document;

public sealed class DocumentDto
{
    public Guid Id { get; set; }

    public Guid PatientId { get; set; }

    public string PatientName { get; set; } = string.Empty;

    public string FileName { get; set; } = string.Empty;

    public string FileType { get; set; } = string.Empty;

    public string FilePath { get; set; } = string.Empty;

    public string ContentType { get; set; } = string.Empty;
    
    public long FileSize { get; set; }
    
    public string Description { get; set; } = string.Empty;

    public DateTime UploadedAt { get; set; }
}
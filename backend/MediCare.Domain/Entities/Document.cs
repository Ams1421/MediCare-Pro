using MediCare.Domain.Common;
using MediCare.Domain.Enums;
using System.ComponentModel.DataAnnotations;

namespace MediCare.Domain.Entities;

public class Document : BaseEntity
{
    [Required]
    public Guid PatientId { get; set; }

    [Required]
    public DocumentType DocumentType { get; set; }

    [Required]
    [StringLength(200)]
    public string FileName { get; set; } = string.Empty;

    [Required]
    [StringLength(500)]
    public string FilePath { get; set; } = string.Empty;

    [StringLength(200)]
    public string? ContentType { get; set; }

    public long FileSize { get; set; }

    [StringLength(500)]
    public string? Description { get; set; }

    // Navigation Property
    public Patient Patient { get; set; } = null!;
}
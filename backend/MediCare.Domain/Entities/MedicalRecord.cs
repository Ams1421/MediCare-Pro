using MediCare.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace MediCare.Domain.Entities;

public class MedicalRecord : BaseEntity
{
    [Required]
    public Guid PatientId { get; set; }

    [Required]
    public Guid DoctorId { get; set; }

    [Required]
    public DateTime VisitDate { get; set; } = DateTime.UtcNow;

    [Required]
    [StringLength(1000)]
    public string Diagnosis { get; set; } = string.Empty;

    [StringLength(1000)]
    public string? Symptoms { get; set; }

    [StringLength(2000)]
    public string? Treatment { get; set; }

    [StringLength(2000)]
    public string? Prescription { get; set; }

    [StringLength(2000)]
    public string? Remarks { get; set; }

    // Navigation Properties
    public Patient Patient { get; set; } = null!;

    public Doctor Doctor { get; set; } = null!;
}
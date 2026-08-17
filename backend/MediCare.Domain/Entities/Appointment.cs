using MediCare.Domain.Common;
using MediCare.Domain.Enums;
using System.ComponentModel.DataAnnotations;

namespace MediCare.Domain.Entities;

public class Appointment : BaseEntity
{
    [Required]
    public Guid PatientId { get; set; }

    [Required]
    public Guid DoctorId { get; set; }

    [Required]
    public DateTime AppointmentDate { get; set; }

    [Required]
    [StringLength(500)]
    public string Reason { get; set; } = string.Empty;

    [StringLength(1000)]
    public string? Symptoms { get; set; }

    [StringLength(1000)]
    public string? Diagnosis { get; set; }

    [StringLength(1000)]
    public string? Prescription { get; set; }

    [StringLength(1000)]
    public string? Notes { get; set; }

    public AppointmentStatus Status { get; set; } = AppointmentStatus.Scheduled;

    // Navigation Properties
    public Patient Patient { get; set; } = null!;

    public Doctor Doctor { get; set; } = null!;

    public Billing? Billing { get; set; }
}
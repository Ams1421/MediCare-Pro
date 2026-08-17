using MediCare.Domain.Common;
using MediCare.Domain.Enums;
using System.ComponentModel.DataAnnotations;

namespace MediCare.Domain.Entities;

public class Patient : BaseEntity
{
    [Required]
    [StringLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string LastName { get; set; } = string.Empty;

    public string FullName => $"{FirstName} {LastName}";

    [Required]
    public DateTime DateOfBirth { get; set; }

    public Gender Gender { get; set; }

    [Required]
    [Phone]
    [StringLength(20)]
    public string PhoneNumber { get; set; } = string.Empty;

    [EmailAddress]
    [StringLength(150)]
    public string? Email { get; set; }

    [Required]
    [StringLength(500)]
    public string Address { get; set; } = string.Empty;

    [StringLength(100)]
    public string? BloodGroup { get; set; }

    [StringLength(1000)]
    public string? Allergies { get; set; }

    [StringLength(1000)]
    public string? MedicalHistory { get; set; }

    [StringLength(100)]
    public string? EmergencyContactName { get; set; }

    [Phone]
    [StringLength(20)]
    public string? EmergencyContactNumber { get; set; }

    public bool IsActive { get; set; } = true;

    // Navigation Properties
    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();

    public ICollection<MedicalRecord> MedicalRecords { get; set; } = new List<MedicalRecord>();

    public ICollection<Billing> Billings { get; set; } = new List<Billing>();

    public ICollection<Document> Documents { get; set; } = new List<Document>();
}
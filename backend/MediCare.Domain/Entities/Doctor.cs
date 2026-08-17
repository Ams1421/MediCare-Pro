using MediCare.Domain.Common;
using MediCare.Domain.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MediCare.Domain.Entities;

public class Doctor : BaseEntity
{
    [Required]
    [StringLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string LastName { get; set; } = string.Empty;

    [NotMapped]
    public string FullName => $"{FirstName} {LastName}";

    [Required]
    [EmailAddress]
    [StringLength(150)]
    public string Email { get; set; } = string.Empty;

    [Phone]
    [StringLength(20)]
    public string? PhoneNumber { get; set; }

    [Required]
    [StringLength(100)]
    public string Specialization { get; set; } = string.Empty;

    public Gender Gender { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal ConsultationFee { get; set; }

    public int ExperienceYears { get; set; }

    public DateTime DateOfJoining { get; set; } = DateTime.UtcNow;

    public bool IsAvailable { get; set; } = true;

    // Foreign Key
    public Guid DepartmentId { get; set; }

    // Navigation Properties
    public Department Department { get; set; } = null!;

    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();

    public ICollection<MedicalRecord> MedicalRecords { get; set; } = new List<MedicalRecord>();
}
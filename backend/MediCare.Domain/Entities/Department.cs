using MediCare.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace MediCare.Domain.Entities;

public class Department : BaseEntity
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;

    [StringLength(500)]
    public string? Description { get; set; }

    public bool IsActive { get; set; } = true;

    // Navigation Properties
    public ICollection<Doctor> Doctors { get; set; } = new List<Doctor>();
}
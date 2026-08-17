namespace MediCare.Application.DTOs.Doctor;

public sealed class DoctorDto
{
    public Guid Id { get; set; }

    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public string FullName { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public string? PhoneNumber { get; set; }

    public string Specialization { get; set; } = string.Empty;

    public string Gender { get; set; } = string.Empty;

    public decimal ConsultationFee { get; set; }

    public int ExperienceYears { get; set; }

    public DateTime DateOfJoining { get; set; }

    public bool IsAvailable { get; set; }

    public Guid DepartmentId { get; set; }

    public string DepartmentName { get; set; } = string.Empty;
}
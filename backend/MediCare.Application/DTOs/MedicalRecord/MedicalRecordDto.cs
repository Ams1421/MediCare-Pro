namespace MediCare.Application.DTOs.MedicalRecord;

public sealed class MedicalRecordDto
{
    public Guid Id { get; set; }

    public Guid PatientId { get; set; }

    public string PatientName { get; set; } = string.Empty;

    public Guid DoctorId { get; set; }

    public string DoctorName { get; set; } = string.Empty;

    public DateTime VisitDate { get; set; }

    public string Diagnosis { get; set; } = string.Empty;

    public string Treatment { get; set; } = string.Empty;

    public string Prescription { get; set; } = string.Empty;

    public string? Remarks { get; set; }

    public string Notes { get; set; } = string.Empty;
}
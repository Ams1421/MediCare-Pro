namespace MediCare.Application.DTOs.Appointment;

public sealed class CreateAppointmentDto
{
    public Guid PatientId { get; set; }

    public Guid DoctorId { get; set; }

    public DateTime AppointmentDate { get; set; }

    public string Reason { get; set; } = string.Empty;

    public string Symptoms { get; set; } = string.Empty;

    public string Notes { get; set; } = string.Empty;
}
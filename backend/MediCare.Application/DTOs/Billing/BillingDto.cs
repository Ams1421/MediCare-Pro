namespace MediCare.Application.DTOs.Billing;

public sealed class BillingDto
{
    public Guid Id { get; set; }

    public Guid PatientId { get; set; }

    public Guid? AppointmentId { get; set; }

    public decimal ConsultationFee { get; set; }

    public decimal MedicineCharge { get; set; }

    public decimal LaboratoryCharge { get; set; }

    public decimal OtherCharges { get; set; }

    public decimal PaidAmount { get; set; }

    public decimal TotalAmount { get; set; }

    public string Status { get; set; } = string.Empty;

    public DateTime? PaymentDate { get; set; }

    public string? PaymentMethod { get; set; }

    public string? Remarks { get; set; }
}
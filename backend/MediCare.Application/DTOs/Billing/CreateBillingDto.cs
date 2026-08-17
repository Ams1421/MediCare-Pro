namespace MediCare.Application.DTOs.Billing;

public sealed class CreateBillingDto
{
    public Guid AppointmentId { get; set; }

    public decimal Amount { get; set; }

    public decimal PaidAmount { get; set; }

    public string PaymentMethod { get; set; } = string.Empty;

    public string? Remarks { get; set; }
}
namespace MediCare.Application.DTOs.Billing;

public sealed class UpdateBillingDto
{
    public decimal Amount { get; set; }

    public decimal PaidAmount { get; set; }

    public string PaymentMethod { get; set; } = string.Empty;

    public string? Remarks { get; set; }

    public Guid AppointmentId { get; set; }
}
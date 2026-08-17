using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using MediCare.Domain.Common;
using MediCare.Domain.Enums;

namespace MediCare.Domain.Entities;

public class Billing : BaseEntity
{
    [Required]
    public Guid PatientId { get; set; }

    public Guid? AppointmentId { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal ConsultationFee { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal MedicineCharge { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal LaboratoryCharge { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal OtherCharges { get; set; }

    // Amount already paid by the patient
    [Column(TypeName = "decimal(18,2)")]
    public decimal PaidAmount { get; set; }

    // Calculated total amount
    [NotMapped]
    public decimal TotalAmount =>
        ConsultationFee +
        MedicineCharge +
        LaboratoryCharge +
        OtherCharges;

    public BillingStatus Status { get; set; } = BillingStatus.Pending;

    public DateTime? PaymentDate { get; set; }

    [StringLength(100)]
    public string? PaymentMethod { get; set; }

    [StringLength(500)]
    public string? Remarks { get; set; }

    // Navigation properties
    public Patient Patient { get; set; } = null!;

    public Appointment? Appointment { get; set; }
}
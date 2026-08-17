using MediCare.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace MediCare.Persistence.Configurations;

public class BillingConfiguration : IEntityTypeConfiguration<Billing>
{
    public void Configure(EntityTypeBuilder<Billing> builder)
    {
        builder.ToTable("Billings");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.ConsultationFee)
            .HasPrecision(18, 2);

        builder.Property(x => x.MedicineCharge)
            .HasPrecision(18, 2);

        builder.Property(x => x.LaboratoryCharge)
            .HasPrecision(18, 2);

        builder.Property(x => x.OtherCharges)
            .HasPrecision(18, 2);

        builder.Ignore(x => x.TotalAmount);

        builder.Property(x => x.PaymentMethod)
            .HasMaxLength(100);

        builder.Property(x => x.Remarks)
            .HasMaxLength(500);

        builder.HasIndex(x => x.Status);

        builder.HasOne(x => x.Patient)
            .WithMany(x => x.Billings)
            .HasForeignKey(x => x.PatientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(x => x.Appointment)
            .WithOne(x => x.Billing)
            .HasForeignKey<Billing>(x => x.AppointmentId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
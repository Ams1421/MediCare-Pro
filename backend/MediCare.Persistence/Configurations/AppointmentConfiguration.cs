using MediCare.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace MediCare.Persistence.Configurations;

public class AppointmentConfiguration : IEntityTypeConfiguration<Appointment>
{
    public void Configure(EntityTypeBuilder<Appointment> builder)
    {
        builder.ToTable("Appointments");

        // Primary Key
        builder.HasKey(x => x.Id);

        // Properties
        builder.Property(x => x.Reason)
            .HasMaxLength(500)
            .IsRequired();

        builder.Property(x => x.Symptoms)
            .HasMaxLength(1000);

        builder.Property(x => x.Diagnosis)
            .HasMaxLength(1000);

        builder.Property(x => x.Prescription)
            .HasMaxLength(1000);

        builder.Property(x => x.Notes)
            .HasMaxLength(1000);

        // Index
        builder.HasIndex(x => x.AppointmentDate);

        // Patient Relationship
        builder.HasOne(x => x.Patient)
            .WithMany(x => x.Appointments)
            .HasForeignKey(x => x.PatientId)
            .OnDelete(DeleteBehavior.Restrict);

        // Doctor Relationship
        builder.HasOne(x => x.Doctor)
            .WithMany(x => x.Appointments)
            .HasForeignKey(x => x.DoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        // Billing Relationship
        builder.HasOne(x => x.Billing)
            .WithOne(x => x.Appointment)
            .HasForeignKey<Billing>(x => x.AppointmentId)
            .OnDelete(DeleteBehavior.Restrict);

        // IMPORTANT:
        // No HasQueryFilter here.
        // Appointment deletion will be REAL/HARD DELETE.
    }
}
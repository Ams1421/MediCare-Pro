using MediCare.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace MediCare.Persistence.Configurations;

public class MedicalRecordConfiguration : IEntityTypeConfiguration<MedicalRecord>
{
    public void Configure(EntityTypeBuilder<MedicalRecord> builder)
    {
        builder.ToTable("MedicalRecords");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.Diagnosis)
            .HasMaxLength(1000)
            .IsRequired();

        builder.Property(x => x.Symptoms)
            .HasMaxLength(1000);

        builder.Property(x => x.Treatment)
            .HasMaxLength(2000);

        builder.Property(x => x.Prescription)
            .HasMaxLength(2000);

        builder.Property(x => x.Remarks)
            .HasMaxLength(2000);

        builder.HasIndex(x => x.VisitDate);

        builder.HasOne(x => x.Patient)
            .WithMany(x => x.MedicalRecords)
            .HasForeignKey(x => x.PatientId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(x => x.Doctor)
            .WithMany(x => x.MedicalRecords)
            .HasForeignKey(x => x.DoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
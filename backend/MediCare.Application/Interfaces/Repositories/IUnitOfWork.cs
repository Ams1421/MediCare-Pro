using MediCare.Domain.Common;
using MediCare.Domain.Entities;

namespace MediCare.Application.Interfaces.Repositories;

public interface IUnitOfWork : IDisposable
{
    IGenericRepository<T> Repository<T>()
        where T : BaseEntity;

    IGenericRepository<MediCare.Domain.Entities.Department> Departments { get; }

    IGenericRepository<MediCare.Domain.Entities.Doctor> Doctors { get; }

    IGenericRepository<MediCare.Domain.Entities.Patient> Patients { get; }

    IGenericRepository<MediCare.Domain.Entities.Appointment> Appointments { get; }

    IGenericRepository<MediCare.Domain.Entities.MedicalRecord> MedicalRecords { get; }

    IGenericRepository<MediCare.Domain.Entities.Billing> Billings { get; }

    IGenericRepository<MediCare.Domain.Entities.Medicine> Medicines { get; }

    IGenericRepository<MediCare.Domain.Entities.Document> Documents { get; }

    IGenericRepository<MediCare.Domain.Entities.AuditLog> AuditLogs { get; }

    Task<int> SaveChangesAsync(
        CancellationToken cancellationToken = default);

    int SaveChanges();

    Task BeginTransactionAsync();

    Task CommitTransactionAsync();

    Task RollbackTransactionAsync();
}
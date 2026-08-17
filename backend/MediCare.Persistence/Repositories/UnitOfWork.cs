using Microsoft.EntityFrameworkCore.Storage;
using MediCare.Application.Interfaces.Repositories;
using MediCare.Domain.Common;
using MediCare.Domain.Entities;
using MediCare.Persistence.Contexts;

namespace MediCare.Persistence.Repositories;

public class UnitOfWork : IUnitOfWork
{
    private readonly ApplicationDbContext _context;

    private IDbContextTransaction? _transaction;

    private readonly Dictionary<Type, object> _repositories = new();

    public UnitOfWork(ApplicationDbContext context)
    {
        _context = context;
    }

    #region Generic Repository

    public IGenericRepository<T> Repository<T>() where T : BaseEntity
    {
        var type = typeof(T);

        if (!_repositories.ContainsKey(type))
        {
            var repository = new GenericRepository<T>(_context);

            _repositories.Add(type, repository);
        }

        return (IGenericRepository<T>)_repositories[type];
    }

    #endregion

    #region Entity Repositories

    public IGenericRepository<Department> Departments
        => Repository<Department>();

    public IGenericRepository<Doctor> Doctors
        => Repository<Doctor>();

    public IGenericRepository<Patient> Patients
        => Repository<Patient>();

    public IGenericRepository<Appointment> Appointments
        => Repository<Appointment>();

    public IGenericRepository<MedicalRecord> MedicalRecords
        => Repository<MedicalRecord>();

    public IGenericRepository<Billing> Billings
        => Repository<Billing>();

    public IGenericRepository<Medicine> Medicines
        => Repository<Medicine>();

    public IGenericRepository<Document> Documents
        => Repository<Document>();

    public IGenericRepository<AuditLog> AuditLogs
        => Repository<AuditLog>();

    #endregion

        #region Save Changes

    public async Task<int> SaveChangesAsync(
        CancellationToken cancellationToken = default)
    {
        return await _context.SaveChangesAsync(cancellationToken);
    }

    public int SaveChanges()
    {
        return _context.SaveChanges();
    }

    #endregion

    #region Transactions

    public async Task BeginTransactionAsync()
    {
        if (_transaction != null)
            return;

        _transaction = await _context.Database.BeginTransactionAsync();
    }

    public async Task CommitTransactionAsync()
    {
        if (_transaction == null)
            return;

        try
        {
            await _context.SaveChangesAsync();
            await _transaction.CommitAsync();
        }
        catch
        {
            await _transaction.RollbackAsync();
            throw;
        }
        finally
        {
            await _transaction.DisposeAsync();
            _transaction = null;
        }
    }

    public async Task RollbackTransactionAsync()
    {
        if (_transaction == null)
            return;

        await _transaction.RollbackAsync();
        await _transaction.DisposeAsync();

        _transaction = null;
    }

    #endregion

    #region Dispose

    public void Dispose()
    {
        _transaction?.Dispose();
        _context.Dispose();

        GC.SuppressFinalize(this);
    }

    #endregion
}
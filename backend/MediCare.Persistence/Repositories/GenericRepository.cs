using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using MediCare.Application.Interfaces.Specifications;
using MediCare.Domain.Common;
using MediCare.Persistence.Contexts;
using MediCare.Persistence.Specifications;

namespace MediCare.Persistence.Repositories;

public class GenericRepository<T> : IGenericRepository<T>
    where T : BaseEntity
{
    protected readonly ApplicationDbContext _context;
    protected readonly DbSet<T> _dbSet;

    public GenericRepository(ApplicationDbContext context)
    {
        _context = context;
        _dbSet = context.Set<T>();
    }

    // =========================
    // Specification
    // =========================

    protected IQueryable<T> ApplySpecification(
        ISpecification<T> specification)
    {
        ArgumentNullException.ThrowIfNull(specification);

        return SpecificationEvaluator<T>.GetQuery(
            _dbSet.AsQueryable(),
            specification);
    }

    // =========================
    // Query
    // =========================

    public async Task<IReadOnlyList<T>> GetAllAsync()
    {
        return await _dbSet
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<IReadOnlyList<T>> GetAllAsync(
        Expression<Func<T, bool>> predicate)
    {
        ArgumentNullException.ThrowIfNull(predicate);

        return await _dbSet
            .Where(predicate)
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<T?> GetByIdAsync(Guid id)
    {
        return await _dbSet.FindAsync(id);
    }

    public async Task<T?> GetEntityWithSpecificationAsync(
        ISpecification<T> specification)
    {
        ArgumentNullException.ThrowIfNull(specification);

        return await ApplySpecification(specification)
            .FirstOrDefaultAsync();
    }

    public async Task<IReadOnlyList<T>> ListAsync(
        ISpecification<T> specification)
    {
        ArgumentNullException.ThrowIfNull(specification);

        return await ApplySpecification(specification)
            .ToListAsync();
    }

    public async Task<int> CountAsync(
        ISpecification<T> specification)
    {
        ArgumentNullException.ThrowIfNull(specification);

        return await ApplySpecification(specification)
            .CountAsync();
    }

    // =========================
    // Exists
    // =========================

    public bool Exists(
        Expression<Func<T, bool>> predicate)
    {
        ArgumentNullException.ThrowIfNull(predicate);

        return _dbSet.Any(predicate);
    }

    public async Task<bool> ExistsAsync(
        Expression<Func<T, bool>> predicate)
    {
        ArgumentNullException.ThrowIfNull(predicate);

        return await _dbSet.AnyAsync(predicate);
    }

    // =========================
    // Queryable
    // =========================

    public IQueryable<T> AsQueryable()
    {
        return _dbSet.AsQueryable();
    }

    // =========================
    // Create
    // =========================

    public async Task AddAsync(T entity)
    {
        ArgumentNullException.ThrowIfNull(entity);

        await _dbSet.AddAsync(entity);
    }

    public async Task AddRangeAsync(
        IEnumerable<T> entities)
    {
        ArgumentNullException.ThrowIfNull(entities);

        await _dbSet.AddRangeAsync(entities);
    }

    // =========================
    // Update
    // =========================

    public void Update(T entity)
    {
        ArgumentNullException.ThrowIfNull(entity);

        _dbSet.Update(entity);
    }

    // =========================
    // Actual Delete
    // =========================

    public void Delete(T entity)
    {
        ArgumentNullException.ThrowIfNull(entity);

        _dbSet.Remove(entity);
    }

    public void DeleteRange(
        IEnumerable<T> entities)
    {
        ArgumentNullException.ThrowIfNull(entities);

        _dbSet.RemoveRange(entities);
    }
}
using System.Linq.Expressions;
using MediCare.Application.Interfaces.Specifications;
using MediCare.Domain.Common;

public interface IGenericRepository<T>
    where T : BaseEntity
{
    // =========================
    // Query
    // =========================

    Task<IReadOnlyList<T>> GetAllAsync();

    Task<IReadOnlyList<T>> GetAllAsync(
        Expression<Func<T, bool>> predicate);

    Task<T?> GetByIdAsync(Guid id);

    Task<T?> GetEntityWithSpecificationAsync(
        ISpecification<T> specification);

    Task<IReadOnlyList<T>> ListAsync(
        ISpecification<T> specification);

    Task<int> CountAsync(
        ISpecification<T> specification);

    bool Exists(
        Expression<Func<T, bool>> predicate);

    Task<bool> ExistsAsync(
        Expression<Func<T, bool>> predicate);

    IQueryable<T> AsQueryable();

    // =========================
    // CRUD
    // =========================

    Task AddAsync(T entity);

    Task AddRangeAsync(
        IEnumerable<T> entities);

    void Update(T entity);

    void Delete(T entity);

    void DeleteRange(
        IEnumerable<T> entities);
}
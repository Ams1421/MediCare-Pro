using MediCare.Application.Interfaces.Specifications;
using Microsoft.EntityFrameworkCore;

namespace MediCare.Persistence.Specifications;

public static class SpecificationEvaluator<TEntity>
    where TEntity : class
{
    public static IQueryable<TEntity> GetQuery(
        IQueryable<TEntity> inputQuery,
        ISpecification<TEntity> specification)
    {
        IQueryable<TEntity> query = inputQuery;

        // Criteria
        if (specification.Criteria != null)
        {
            query = query.Where(specification.Criteria);
        }

        // No Tracking
        if (specification.AsNoTracking)
        {
            query = query.AsNoTracking();
        }

        // Includes
        query = specification.Includes.Aggregate(
            query,
            (current, include) => current.Include(include));

        // String Includes
        query = specification.IncludeStrings.Aggregate(
            query,
            (current, include) => current.Include(include));

        // Order By
        if (specification.OrderBy != null)
        {
            query = query.OrderBy(specification.OrderBy);
        }

        // Order By Descending
        if (specification.OrderByDescending != null)
        {
            query = query.OrderByDescending(
                specification.OrderByDescending);
        }

        // Distinct
        if (specification.IsDistinct)
        {
            query = query.Distinct();
        }

        // Paging
        if (specification.IsPagingEnabled)
        {
            query = query
                .Skip(specification.Skip)
                .Take(specification.Take);
        }

        return query;
    }
}
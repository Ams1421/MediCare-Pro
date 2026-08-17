using System.Linq.Expressions;
using MediCare.Application.Interfaces.Specifications;

namespace MediCare.Application.Interfaces.Specifications;

public interface ISpecification<T>
{
    Expression<Func<T, bool>>? Criteria { get; }

    List<Expression<Func<T, object>>> Includes { get; }

    List<string> IncludeStrings { get; }

    Expression<Func<T, object>>? OrderBy { get; }

    Expression<Func<T, object>>? OrderByDescending { get; }

    bool IsDistinct { get; }

    bool AsNoTracking { get; }

    int Take { get; }

    int Skip { get; }

    bool IsPagingEnabled { get; }
}
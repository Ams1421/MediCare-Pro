using System.Linq.Expressions;

using MediCare.Application.Interfaces.Specifications;
using MediCare.Domain.Entities;

namespace MediCare.Application.Specifications.Doctors;

public sealed class DoctorsWithDepartmentSpecification
    : ISpecification<Doctor>
{
    private readonly Guid? _doctorId;

    public DoctorsWithDepartmentSpecification()
    {
        _doctorId = null;
    }

    public DoctorsWithDepartmentSpecification(Guid doctorId)
    {
        _doctorId = doctorId;
    }

    public Expression<Func<Doctor, bool>>? Criteria =>
        _doctorId.HasValue
            ? doctor => doctor.Id == _doctorId.Value
            : null;

    public List<Expression<Func<Doctor, object>>> Includes { get; }
        = new()
        {
            doctor => doctor.Department
        };

    public List<string> IncludeStrings { get; }
        = new();

    public Expression<Func<Doctor, object>>? OrderBy =>
        doctor => doctor.LastName;

    public Expression<Func<Doctor, object>>? OrderByDescending =>
        null;

    public bool IsDistinct => false;

    public bool AsNoTracking => true;

    public int Take => 0;

    public int Skip => 0;

    public bool IsPagingEnabled => false;
}
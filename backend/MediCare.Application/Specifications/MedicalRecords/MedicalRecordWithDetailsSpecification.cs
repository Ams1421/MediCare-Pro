using MediCare.Application.Interfaces.Specifications;
using MediCare.Domain.Entities;

namespace MediCare.Application.Specifications.MedicalRecords;

public sealed class MedicalRecordWithDetailsSpecification
    : ISpecification<MedicalRecord>
{
    public MedicalRecordWithDetailsSpecification()
    {
        Includes.Add(x => x.Patient);
        Includes.Add(x => x.Doctor);
        AsNoTracking = true;
    }

    public MedicalRecordWithDetailsSpecification(Guid id)
    {
        Criteria = x => x.Id == id && !x.IsDeleted;

        Includes.Add(x => x.Patient);
        Includes.Add(x => x.Doctor);

        AsNoTracking = true;
    }

    public System.Linq.Expressions.Expression<
        Func<MedicalRecord, bool>>? Criteria
    { get; }

    public List<System.Linq.Expressions.Expression<
        Func<MedicalRecord, object>>> Includes
    { get; } = [];

    public List<string> IncludeStrings { get; } = [];

    public System.Linq.Expressions.Expression<
        Func<MedicalRecord, object>>? OrderBy
    { get; }

    public System.Linq.Expressions.Expression<
        Func<MedicalRecord, object>>? OrderByDescending
    { get; }

    public bool IsDistinct { get; }

    public bool AsNoTracking { get; }

    public int Take { get; }

    public int Skip { get; }

    public bool IsPagingEnabled { get; }
}
using MediCare.Application.Interfaces.Specifications;
using MediCare.Domain.Entities;

namespace MediCare.Application.Specifications.Appointments;

public sealed class AppointmentWithDetailsSpecification
    : ISpecification<Appointment>
{
    public AppointmentWithDetailsSpecification()
    {
        Includes.Add(x => x.Patient);
        Includes.Add(x => x.Doctor);

        IncludeStrings.Add("Doctor.Department");

        AsNoTracking = true;
    }

    public AppointmentWithDetailsSpecification(Guid id)
    {
        Criteria = x => x.Id == id;

        Includes.Add(x => x.Patient);
        Includes.Add(x => x.Doctor);

        IncludeStrings.Add("Doctor.Department");

        AsNoTracking = true;
    }

    public System.Linq.Expressions.Expression<Func<Appointment, bool>>? Criteria
    {
        get;
    }

    public List<System.Linq.Expressions.Expression<Func<Appointment, object>>> Includes
    {
        get;
    } = [];

    public List<string> IncludeStrings
    {
        get;
    } = [];

    public System.Linq.Expressions.Expression<Func<Appointment, object>>? OrderBy
    {
        get;
    }

    public System.Linq.Expressions.Expression<Func<Appointment, object>>? OrderByDescending
    {
        get;
    }

    public bool IsDistinct
    {
        get;
    }

    public bool AsNoTracking
    {
        get;
    }

    public int Take
    {
        get;
    }

    public int Skip
    {
        get;
    }

    public bool IsPagingEnabled
    {
        get;
    }
}
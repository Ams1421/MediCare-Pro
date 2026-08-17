using AutoMapper;
using MediCare.Application.DTOs.Doctor;
using MediCare.Domain.Entities;

namespace MediCare.Application.Mappings;

public sealed class DoctorProfile : Profile
{
    public DoctorProfile()
    {
        CreateMap<Doctor, DoctorDto>()
            .ForMember(
                d => d.FullName,
                o => o.MapFrom(s => s.FullName)
            )
            .ForMember(
                d => d.DepartmentName,
                o => o.MapFrom(s => s.Department.Name)
            );

        CreateMap<CreateDoctorDto, Doctor>();

        CreateMap<UpdateDoctorDto, Doctor>()
            .ForMember(
                d => d.Id,
                o => o.Ignore()
            )
            .ForMember(
                d => d.CreatedAt,
                o => o.Ignore()
            );
    }
}
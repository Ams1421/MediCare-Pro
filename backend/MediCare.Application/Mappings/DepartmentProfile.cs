using AutoMapper;
using MediCare.Application.DTOs.Department;
using MediCare.Domain.Entities;

namespace MediCare.Application.Mappings;

public sealed class DepartmentProfile : Profile
{
    public DepartmentProfile()
    {
        CreateMap<Department, DepartmentDto>();

        CreateMap<CreateDepartmentDto, Department>();

        CreateMap<UpdateDepartmentDto, Department>();
    }
}
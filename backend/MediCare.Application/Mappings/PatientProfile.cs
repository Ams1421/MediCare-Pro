using AutoMapper;
using MediCare.Application.DTOs.Patient;
using MediCare.Domain.Entities;

namespace MediCare.Application.Mappings;

public sealed class PatientProfile : Profile
{
    public PatientProfile()
    {
        CreateMap<Patient, PatientDto>()
            .ForMember(
                d => d.EmergencyContact,
                o => o.MapFrom(s => s.EmergencyContactNumber)
            );

        CreateMap<CreatePatientDto, Patient>()
            .ForMember(
                d => d.EmergencyContactNumber,
                o => o.MapFrom(s => s.EmergencyContact)
            );

        CreateMap<UpdatePatientDto, Patient>()
            // Never change the primary key during update
            .ForMember(
                d => d.Id,
                o => o.Ignore()
            )
            // Keep database audit fields unchanged
            .ForMember(
                d => d.CreatedAt,
                o => o.Ignore()
            )
            .ForMember(
                d => d.UpdatedAt,
                o => o.Ignore()
            )
            .ForMember(
                d => d.EmergencyContactNumber,
                o => o.MapFrom(s => s.EmergencyContact)
            );
    }
}
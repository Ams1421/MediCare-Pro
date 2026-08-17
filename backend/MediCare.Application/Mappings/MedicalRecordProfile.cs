using AutoMapper;
using MediCare.Application.DTOs.MedicalRecord;
using MediCare.Domain.Entities;

namespace MediCare.Application.Mappings;

public sealed class MedicalRecordProfile : Profile
{
    public MedicalRecordProfile()
    {
        CreateMap<MedicalRecord, MedicalRecordDto>()
            .ForMember(d => d.PatientName,
                o => o.MapFrom(s => s.Patient.FullName))
            .ForMember(d => d.DoctorName,
                o => o.MapFrom(s => s.Doctor.FullName))
            .ForMember(d => d.Notes,
                o => o.MapFrom(s => s.Remarks));

        CreateMap<CreateMedicalRecordDto, MedicalRecord>()
            .ForMember(d => d.Remarks,
                o => o.MapFrom(s => s.Notes));

        CreateMap<UpdateMedicalRecordDto, MedicalRecord>()
            .ForMember(d => d.Remarks,
                o => o.MapFrom(s => s.Notes));
    }
}
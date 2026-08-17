using AutoMapper;
using MediCare.Application.DTOs.Appointment;
using MediCare.Domain.Entities;
using MediCare.Domain.Enums;

namespace MediCare.Application.Mappings;

public sealed class AppointmentProfile : Profile
{
    public AppointmentProfile()
    {
        // Entity -> DTO
        CreateMap<Appointment, AppointmentDto>()
            .ForMember(
                d => d.PatientName,
                o => o.MapFrom(s => s.Patient.FullName))
            .ForMember(
                d => d.DoctorName,
                o => o.MapFrom(s => s.Doctor.FullName))
            .ForMember(
                d => d.DepartmentId,
                o => o.MapFrom(s => s.Doctor.DepartmentId))
            .ForMember(
                d => d.DepartmentName,
                o => o.MapFrom(s => s.Doctor.Department.Name))
            .ForMember(
                d => d.Status,
                o => o.MapFrom(s => s.Status.ToString()));

        // Create DTO -> Entity
        CreateMap<CreateAppointmentDto, Appointment>()
            .ForMember(
                d => d.Id,
                o => o.Ignore());

        // Update DTO -> Entity
        CreateMap<UpdateAppointmentDto, Appointment>()
            .ForMember(
                d => d.Id,
                o => o.Ignore())
            .ForMember(
                d => d.Status,
                o => o.MapFrom(s =>
                    Enum.Parse<AppointmentStatus>(
                        s.Status,
                        true)));
    }
}
using AutoMapper;
using MediCare.Application.DTOs.Billing;
using MediCare.Domain.Entities;

namespace MediCare.Application.Mappings;

public sealed class BillingProfile : Profile
{
    public BillingProfile()
    {
        // =====================================================
        // Billing -> BillingDto
        // =====================================================

        CreateMap<Billing, BillingDto>()
            .ForMember(
                d => d.TotalAmount,
                o => o.MapFrom(s => s.TotalAmount)
            )
            .ForMember(
                d => d.Status,
                o => o.MapFrom(s => s.Status.ToString())
            );

        // =====================================================
        // CreateBillingDto -> Billing
        // =====================================================

        CreateMap<CreateBillingDto, Billing>()
            .ForMember(
                d => d.Id,
                o => o.Ignore()
            )
            .ForMember(
                d => d.PatientId,
                o => o.Ignore()
            )
            .ForMember(
                d => d.ConsultationFee,
                o => o.MapFrom(s => s.Amount)
            )
            .ForMember(
                d => d.PaidAmount,
                o => o.MapFrom(s => s.PaidAmount)
            )
            .ForMember(
                d => d.AppointmentId,
                o => o.MapFrom(s => s.AppointmentId)
            )
            .ForMember(
                d => d.PaymentMethod,
                o => o.MapFrom(s => s.PaymentMethod)
            )
            .ForMember(
                d => d.Remarks,
                o => o.MapFrom(s => s.Remarks)
            );

        // =====================================================
        // UpdateBillingDto -> Billing
        // =====================================================

        CreateMap<UpdateBillingDto, Billing>()
            .ForMember(
                d => d.Id,
                o => o.Ignore()
            )
            .ForMember(
                d => d.PatientId,
                o => o.Ignore()
            )
            .ForMember(
                d => d.ConsultationFee,
                o => o.MapFrom(s => s.Amount)
            )
            .ForMember(
                d => d.PaidAmount,
                o => o.MapFrom(s => s.PaidAmount)
            )
            .ForMember(
                d => d.AppointmentId,
                o => o.MapFrom(s => s.AppointmentId)
            )
            .ForMember(
                d => d.PaymentMethod,
                o => o.MapFrom(s => s.PaymentMethod)
            )
            .ForMember(
                d => d.Remarks,
                o => o.MapFrom(s => s.Remarks)
            );
    }
}
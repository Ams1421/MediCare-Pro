using AutoMapper;
using MediCare.Application.DTOs.Medicine;
using MediCare.Domain.Entities;

namespace MediCare.Application.Mappings;

public sealed class MedicineProfile : Profile
{
    public MedicineProfile()
    {
        CreateMap<Medicine, MedicineDto>();

        CreateMap<CreateMedicineDto, Medicine>();

        CreateMap<UpdateMedicineDto, Medicine>();
    }
}
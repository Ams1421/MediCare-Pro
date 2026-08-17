using AutoMapper;
using MediCare.Application.DTOs.Auth;
using MediCare.Domain.Entities;

namespace MediCare.Application.Mappings;

public sealed class AuthProfile : Profile
{
    public AuthProfile()
    {
        CreateMap<ApplicationUser, UserDto>();

        CreateMap<RegisterDto, ApplicationUser>();
    }
}
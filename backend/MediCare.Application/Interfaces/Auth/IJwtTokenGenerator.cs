using MediCare.Application.DTOs.Auth;
using MediCare.Domain.Entities;

namespace MediCare.Application.Interfaces.Auth;

public interface IJwtTokenGenerator
{
    Task<LoginResponseDto> GenerateTokenAsync(
        ApplicationUser user,
        IList<string> roles);
}
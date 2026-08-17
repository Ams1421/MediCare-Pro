using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Auth;

namespace MediCare.Application.Interfaces.Auth;

public interface IAuthService
{
    Task<Result<LoginResponseDto>> LoginAsync(LoginDto dto);

    Task<Result<UserDto>> RegisterAsync(RegisterDto dto);

    Task<Result> ChangePasswordAsync(string email, ChangePasswordDto dto);

    Task<Result> ForgotPasswordAsync(ForgotPasswordDto dto);

    Task<Result> ResetPasswordAsync(ResetPasswordDto dto);

    Task<Result<UserDto>> GetCurrentUserAsync(string email);
}
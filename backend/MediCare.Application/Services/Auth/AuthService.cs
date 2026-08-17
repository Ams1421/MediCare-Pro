using System.Security.Claims;
using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Auth;
using MediCare.Application.Interfaces.Auth;
using MediCare.Application.Interfaces.Services;
using MediCare.Domain.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;

namespace MediCare.Application.Services.Auth;

public sealed class AuthService : IAuthService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly RoleManager<IdentityRole<Guid>> _roleManager;
    private readonly IConfiguration _configuration;
    private readonly IJwtTokenGenerator _jwtTokenGenerator;
    private readonly IEmailService _emailService;
    private readonly IMapper _mapper;

    public AuthService(
        UserManager<ApplicationUser> userManager,
        RoleManager<IdentityRole<Guid>> roleManager,
        IJwtTokenGenerator jwtTokenGenerator,
        IMapper mapper,
        IEmailService emailService,
        IConfiguration configuration)
    {
        _userManager = userManager;
        _roleManager = roleManager;
        _jwtTokenGenerator = jwtTokenGenerator;
        _mapper = mapper;
        _emailService = emailService;
        _configuration = configuration;
    }

    public async Task<Result<LoginResponseDto>> LoginAsync(LoginDto dto)
    {
        var user = await _userManager.FindByEmailAsync(dto.Email);

        if (user == null)
        {
            return Result<LoginResponseDto>.Failure(
                "Invalid email or password.");
        }

        if (!user.IsActive)
        {
            return Result<LoginResponseDto>.Failure(
                "User account is inactive.");
        }

        var passwordValid = await _userManager.CheckPasswordAsync(
            user,
            dto.Password);

        if (!passwordValid)
        {
            return Result<LoginResponseDto>.Failure(
                "Invalid email or password.");
        }

        var roles = await _userManager.GetRolesAsync(user);

        var response = await _jwtTokenGenerator.GenerateTokenAsync(
            user,
            roles);

        return Result<LoginResponseDto>.Success(
            response,
            "Login successful.");
    }

    public async Task<Result<UserDto>> RegisterAsync(RegisterDto dto)
    {
        var existingUser = await _userManager.FindByEmailAsync(dto.Email);

        if (existingUser != null)
        {
            return Result<UserDto>.Failure(
                "Email is already registered.");
        }

        var user = new ApplicationUser
        {
            Id = Guid.NewGuid(),
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            UserName = dto.Email,
            Email = dto.Email,
            PhoneNumber = dto.PhoneNumber,
            EmailConfirmed = true,
            IsActive = true,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        var identityResult = await _userManager.CreateAsync(
            user,
            dto.Password);

        if (!identityResult.Succeeded)
        {
            var errors = string.Join(
                Environment.NewLine,
                identityResult.Errors.Select(e => e.Description));

            return Result<UserDto>.Failure(errors);
        }

        // Assign default role
        if (await _roleManager.RoleExistsAsync("Patient"))
        {
            await _userManager.AddToRoleAsync(user, "Patient");
        }

        var roles = await _userManager.GetRolesAsync(user);

        var result = new UserDto
        {
            Id = user.Id,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email ?? string.Empty,
            PhoneNumber = user.PhoneNumber ?? string.Empty,
            IsActive = user.IsActive,
            Roles = roles
        };

        return Result<UserDto>.Success(
            result,
            "Registration completed successfully.");
    }

    public async Task<Result> ChangePasswordAsync(
    string email,
    ChangePasswordDto dto)
    {
        var user = await _userManager.FindByEmailAsync(email);

        if (user == null)
            return Result.Failure("User not found.");

        if (dto.NewPassword != dto.ConfirmPassword)
            return Result.Failure("Passwords do not match.");

        var result = await _userManager.ChangePasswordAsync(
            user,
            dto.CurrentPassword,
            dto.NewPassword);

        if (!result.Succeeded)
        {
            var errors = string.Join(
                Environment.NewLine,
                result.Errors.Select(e => e.Description));

            return Result.Failure(errors);
        }

        return Result.Success("Password changed successfully.");
    }

    public async Task<Result> ForgotPasswordAsync(ForgotPasswordDto dto)
    {
        var user = await _userManager.FindByEmailAsync(dto.Email);

        if (user == null)
        {
            return Result.Success(
                "If the email exists, a password reset token has been generated.");
        }

        var token = await _userManager.GeneratePasswordResetTokenAsync(user);
        
        var encodedToken = Uri.EscapeDataString(token);

        var resetLink = $"http://localhost:5173/reset-password?email={Uri.EscapeDataString(user.Email!)}&token={encodedToken}";

        await _emailService.SendPasswordResetEmailAsync(
            user.Email!,
            resetLink);
            
        return Result.Success(
            "Password reset email sent successfully.");
    }

    public async Task<Result> ResetPasswordAsync(ResetPasswordDto dto)
    {
        if (dto.NewPassword != dto.ConfirmPassword)
        {
            return Result.Failure("Passwords do not match.");
        }

        var user = await _userManager.FindByEmailAsync(dto.Email);

        if (user == null)
        {
            return Result.Failure("User not found.");
        }

        var result = await _userManager.ResetPasswordAsync(
            user,
            dto.Token,
            dto.NewPassword);

        if (!result.Succeeded)
        {
            var errors = string.Join(
                Environment.NewLine,
                result.Errors.Select(e => e.Description));

            return Result.Failure(errors);
        }

        return Result.Success(
            "Password reset successfully.");
    }

    public async Task<Result<UserDto>> GetCurrentUserAsync(string email)
    {
        var user = await _userManager.FindByEmailAsync(email);

        if (user == null)
        {
            return Result<UserDto>.Failure("User not found.");
        }

        var roles = await _userManager.GetRolesAsync(user);

        var result = new UserDto
        {
            Id = user.Id,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email ?? string.Empty,
            PhoneNumber = user.PhoneNumber ?? string.Empty,
            IsActive = user.IsActive,
            Roles = roles
        };

        return Result<UserDto>.Success(result);
    }
}
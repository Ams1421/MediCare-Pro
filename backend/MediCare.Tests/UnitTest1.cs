using MediCare.Application.DTOs.Auth;
using MediCare.Application.Validators.Auth;

namespace MediCare.Tests;

public class AuthValidationTests
{
    [Fact]
    public void ForgotPassword_WithInvalidEmail_ShouldFailValidation()
    {
        // Arrange
        var validator = new ForgotPasswordDtoValidator();

        var dto = new ForgotPasswordDto
        {
            Email = "invalid-email"
        };

        // Act
        var result = validator.Validate(dto);

        // Assert
        Assert.False(result.IsValid);
    }

    [Fact]
    public void ForgotPassword_WithValidEmail_ShouldPassValidation()
    {
        // Arrange
        var validator = new ForgotPasswordDtoValidator();

        var dto = new ForgotPasswordDto
        {
            Email = "test@example.com"
        };

        // Act
        var result = validator.Validate(dto);

        // Assert
        Assert.True(result.IsValid);
    }

    [Fact]
    public void ResetPassword_WithMismatchedPasswords_ShouldFailValidation()
    {
        // Arrange
        var validator = new ResetPasswordDtoValidator();

        var dto = new ResetPasswordDto
        {
            Email = "test@example.com",
            Token = "test-token",
            NewPassword = "Password@123",
            ConfirmPassword = "Different@123"
        };

        // Act
        var result = validator.Validate(dto);

        // Assert
        Assert.False(result.IsValid);
    }
}
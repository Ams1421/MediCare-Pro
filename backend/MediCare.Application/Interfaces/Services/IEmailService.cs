using MediCare.Application.DTOs.Email;

namespace MediCare.Application.Interfaces.Services;

public interface IEmailService
{
    Task SendEmailAsync(EmailMessageDto email);

    Task SendPasswordResetEmailAsync(
        string email,
        string resetLink);

    Task SendWelcomeEmailAsync(
        string email,
        string fullName);
}
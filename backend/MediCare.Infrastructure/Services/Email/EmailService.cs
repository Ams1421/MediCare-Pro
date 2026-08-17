using System.Net;
using System.Net.Mail;

using Microsoft.Extensions.Configuration;

using MediCare.Application.DTOs.Email;
using MediCare.Application.Interfaces.Services;

namespace MediCare.Infrastructure.Services.Email;

public sealed class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async Task SendEmailAsync(EmailMessageDto email)
    {
        var smtpServer = _configuration["Email:SmtpServer"];
        var smtpPort = int.Parse(_configuration["Email:Port"] ?? "587");
        var username = _configuration["Email:Username"];
        var password = _configuration["Email:Password"];
        var sender = _configuration["Email:Sender"];

        using var smtp = new SmtpClient(smtpServer)
        {
            Port = smtpPort,
            Credentials = new NetworkCredential(username, password),
            EnableSsl = true
        };

        using var message = new MailMessage
        {
            From = new MailAddress(sender!),
            Subject = email.Subject,
            Body = email.Body,
            IsBodyHtml = email.IsHtml
        };

        message.To.Add(email.To);

        await smtp.SendMailAsync(message);
    }

    public async Task SendPasswordResetEmailAsync(
        string email,
        string resetLink)
    {
        var message = new EmailMessageDto
        {
            To = email,
            Subject = "Reset Your MediCare Password",
            Body = $"""
                    <h2>Password Reset</h2>

                    <p>You requested a password reset.</p>

                    <p>
                        Click below to reset your password:
                    </p>

                    <a href="{resetLink}">
                        Reset Password
                    </a>

                    <p>
                        If you didn't request this,
                        please ignore this email.
                    </p>
                    """,
            IsHtml = true
        };

        await SendEmailAsync(message);
    }

    public async Task SendWelcomeEmailAsync(
        string email,
        string fullName)
    {
        var message = new EmailMessageDto
        {
            To = email,
            Subject = "Welcome to MediCare",
            Body = $"""
                    <h2>Welcome {fullName}</h2>

                    <p>
                        Your MediCare account has been
                        created successfully.
                    </p>

                    <p>
                        Thank you for choosing MediCare.
                    </p>
                    """,
            IsHtml = true
        };

        await SendEmailAsync(message);
    }
}
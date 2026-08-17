using Microsoft.Extensions.DependencyInjection;

using MediCare.Application.Interfaces.Auth;
using MediCare.Application.Interfaces.Services;

using MediCare.Infrastructure.Security;
using MediCare.Infrastructure.Services.Email;
using MediCare.Infrastructure.Services.Storage;
using MediCare.Infrastructure.Extensions;

namespace MediCare.Infrastructure.DependencyInjection;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services)
    {
        services.AddScoped<IJwtTokenGenerator, JwtTokenGenerator>();
        
        services.AddScoped<IEmailService, EmailService>();
        
        services.AddScoped<IFileStorageService, FileStorageService>();
        
        services.AddLoggingServices();

        return services;
    }
}
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace MediCare.Infrastructure.Extensions;

public static class LoggingExtensions
{
    public static IServiceCollection AddLoggingServices(
        this IServiceCollection services)
    {
        services.AddLogging(builder =>
        {
            builder.ClearProviders();

            builder.AddConsole();

            builder.AddDebug();
        });

        return services;
    }
}
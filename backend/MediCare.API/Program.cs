using System.Text;

using MediCare.API.Middleware;
using MediCare.Application.DependencyInjection;
using MediCare.Domain.Entities;
using MediCare.Infrastructure.DependencyInjection;
using MediCare.Persistence.DependencyInjection;
using MediCare.Persistence.Seed;

using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;

var builder = WebApplication.CreateBuilder(args);

// ----------------------------------------------------
// Add Services
// ----------------------------------------------------

builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter your JWT token."
    });

    options.AddSecurityRequirement(document =>
        new OpenApiSecurityRequirement
        {
            {
                new OpenApiSecuritySchemeReference("Bearer", document),
                []
            }
        });
});

builder.Services.AddApplication();

builder.Services.AddInfrastructure();

builder.Services.AddPersistence(builder.Configuration);

builder.Services
    .AddIdentityCore<ApplicationUser>()
    .AddRoles<IdentityRole<Guid>>()
    .AddDefaultTokenProviders();

// ----------------------------------------------------
// JWT Authentication
// ----------------------------------------------------

var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("JWT Key is missing.");

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters =
            new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,
                ValidateIssuerSigningKey = true,

                ValidIssuer =
                    builder.Configuration["Jwt:Issuer"],

                ValidAudience =
                    builder.Configuration["Jwt:Audience"],

                IssuerSigningKey =
                    new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(jwtKey))
            };
    });

builder.Services.AddAuthorization();

// ----------------------------------------------------
// Forwarded Headers
// Required when running behind Render's reverse proxy
// ----------------------------------------------------

builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders =
        ForwardedHeaders.XForwardedFor |
        ForwardedHeaders.XForwardedProto;

    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
});

// ----------------------------------------------------
// Build App
// ----------------------------------------------------

var app = builder.Build();

// ----------------------------------------------------
// Forwarded Headers
// Must run before HTTPS redirection
// ----------------------------------------------------

app.UseForwardedHeaders();

// ----------------------------------------------------
// Database / Identity Seeder
// ----------------------------------------------------

await IdentitySeeder.SeedAsync(app.Services);

app.UseMiddleware<GlobalExceptionMiddleware>();

// ----------------------------------------------------
// Swagger
// Enabled for deployed API testing
// ----------------------------------------------------

app.UseSwagger();

app.UseSwaggerUI();

// ----------------------------------------------------
// HTTPS
// ----------------------------------------------------

if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

// ----------------------------------------------------
// CORS
// ----------------------------------------------------

app.UseCors("Frontend");

// ----------------------------------------------------
// Authentication & Authorization
// ----------------------------------------------------

app.UseAuthentication();

app.UseAuthorization();

// ----------------------------------------------------
// Controllers
// ----------------------------------------------------

app.MapControllers();

app.Run();
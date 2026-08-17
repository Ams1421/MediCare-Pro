using FluentValidation;
using Microsoft.Extensions.DependencyInjection;
using System.Reflection;

using MediCare.Application.Interfaces.Auth;
using MediCare.Application.Interfaces.Department;
using MediCare.Application.Interfaces.Doctor;
using MediCare.Application.Interfaces.Patient;
using MediCare.Application.Interfaces.Appointment;
using MediCare.Application.Interfaces.Billing;
using MediCare.Application.Interfaces.Medicine;
using MediCare.Application.Interfaces.MedicalRecord;
using MediCare.Application.Interfaces.Document;

using MediCare.Application.Services.Auth;
using MediCare.Application.Services.Department;
using MediCare.Application.Services.Doctor;
using MediCare.Application.Services.Patient;
using MediCare.Application.Services.Appointment;
using MediCare.Application.Services.Billing;
using MediCare.Application.Services.Medicine;
using MediCare.Application.Services.MedicalRecord;
using MediCare.Application.Services.Document;

namespace MediCare.Application.DependencyInjection;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(
        this IServiceCollection services)
    {
        services.AddAutoMapper(cfg => { }, typeof(DependencyInjection).Assembly);

        services.AddValidatorsFromAssembly(
            typeof(DependencyInjection).Assembly);

        // Authentication
        services.AddScoped<IAuthService, AuthService>();

        // Master Services
        services.AddScoped<IDepartmentService, DepartmentService>();
        services.AddScoped<IDoctorService, DoctorService>();
        services.AddScoped<IPatientService, PatientService>();

        // Clinical Services
        services.AddScoped<IAppointmentService, AppointmentService>();
        services.AddScoped<IBillingService, BillingService>();

        // Medical Services
        services.AddScoped<IMedicineService, MedicineService>();
        services.AddScoped<IMedicalRecordService, MedicalRecordService>();
        services.AddScoped<IDocumentService, DocumentService>();

        return services;
    }
}
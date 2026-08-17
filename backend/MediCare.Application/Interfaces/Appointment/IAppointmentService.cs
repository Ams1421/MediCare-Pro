using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Appointment;

namespace MediCare.Application.Interfaces.Appointment;

public interface IAppointmentService
{
    Task<Result<IEnumerable<AppointmentDto>>> GetAllAsync();

    Task<Result<AppointmentDto>> GetByIdAsync(Guid id);

    Task<Result<AppointmentDto>> CreateAsync(CreateAppointmentDto dto);

    Task<Result<AppointmentDto>> UpdateAsync(Guid id, UpdateAppointmentDto dto);

    Task<Result> DeleteAsync(Guid id);
}
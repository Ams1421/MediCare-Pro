using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Billing;

namespace MediCare.Application.Interfaces.Billing;

public interface IBillingService
{
    Task<Result<IEnumerable<BillingDto>>> GetAllAsync();

    Task<Result<BillingDto>> GetByIdAsync(Guid id);

    Task<Result<BillingDto>> CreateAsync(CreateBillingDto dto);

    Task<Result<BillingDto>> UpdateAsync(Guid id, UpdateBillingDto dto);

    Task<Result> DeleteAsync(Guid id);
}
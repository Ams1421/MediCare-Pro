using AutoMapper;
using MediCare.Application.Common.Models;
using MediCare.Application.DTOs.Medicine;
using MediCare.Application.Interfaces.Medicine;
using MediCare.Application.Interfaces.Repositories;
using MedicineEntity = MediCare.Domain.Entities.Medicine;

namespace MediCare.Application.Services.Medicine;

public sealed class MedicineService : IMedicineService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public MedicineService(
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    // =========================
    // GET ALL
    // =========================

    public async Task<Result<IEnumerable<MedicineDto>>> GetAllAsync()
    {
        var medicines = await _unitOfWork
            .Medicines
            .GetAllAsync();

        var result = _mapper.Map<IEnumerable<MedicineDto>>(medicines);

        return Result<IEnumerable<MedicineDto>>
            .Success(result);
    }

    // =========================
    // GET BY ID
    // =========================

    public async Task<Result<MedicineDto>> GetByIdAsync(Guid id)
    {
        var medicine = await _unitOfWork
            .Medicines
            .GetByIdAsync(id);

        if (medicine == null)
        {
            return Result<MedicineDto>
                .Failure("Medicine not found.");
        }

        var result = _mapper.Map<MedicineDto>(medicine);

        return Result<MedicineDto>
            .Success(result);
    }

    // =========================
    // CREATE
    // =========================

    public async Task<Result<MedicineDto>> CreateAsync(
        CreateMedicineDto dto)
    {
        var exists = await _unitOfWork
            .Medicines
            .ExistsAsync(x =>
                x.Name == dto.Name);

        if (exists)
        {
            return Result<MedicineDto>
                .Failure("Medicine already exists.");
        }

        var medicine = _mapper.Map<MedicineEntity>(dto);

        await _unitOfWork
            .Medicines
            .AddAsync(medicine);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<MedicineDto>(medicine);

        return Result<MedicineDto>
            .Success(
                result,
                "Medicine created successfully.");
    }

    // =========================
    // UPDATE
    // =========================

    public async Task<Result<MedicineDto>> UpdateAsync(
        Guid id,
        UpdateMedicineDto dto)
    {
        var medicine = await _unitOfWork
            .Medicines
            .GetByIdAsync(id);

        if (medicine == null)
        {
            return Result<MedicineDto>
                .Failure("Medicine not found.");
        }

        var exists = await _unitOfWork
            .Medicines
            .ExistsAsync(x =>
                x.Name == dto.Name &&
                x.Id != id);

        if (exists)
        {
            return Result<MedicineDto>
                .Failure("Medicine name already exists.");
        }

        _mapper.Map(dto, medicine);

        _unitOfWork
            .Medicines
            .Update(medicine);

        await _unitOfWork
            .SaveChangesAsync();

        var result = _mapper.Map<MedicineDto>(medicine);

        return Result<MedicineDto>
            .Success(
                result,
                "Medicine updated successfully.");
    }

    // =========================
    // DELETE - HARD DELETE
    // =========================

    public async Task<Result> DeleteAsync(Guid id)
    {
        var medicine = await _unitOfWork
            .Medicines
            .GetByIdAsync(id);

        if (medicine == null)
        {
            return Result.Failure("Medicine not found.");
        }

        // Actual database delete
        _unitOfWork
            .Medicines
            .Delete(medicine);

        await _unitOfWork
            .SaveChangesAsync();

        return Result.Success(
            "Medicine deleted successfully.");
    }
}
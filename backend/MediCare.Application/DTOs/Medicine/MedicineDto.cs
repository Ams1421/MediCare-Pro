namespace MediCare.Application.DTOs.Medicine;

public sealed class MedicineDto
{
    public Guid Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string GenericName { get; set; } = string.Empty;

    public string Manufacturer { get; set; } = string.Empty;

    public decimal UnitPrice { get; set; }

    public int StockQuantity { get; set; }

    public string? Category { get; set; }
    
    public string? DosageForm { get; set; }
    
    public string? Strength { get; set; }
    
    public int ReorderLevel { get; set; }
    
    public bool IsAvailable { get; set; }

    public DateTime ExpiryDate { get; set; }
}
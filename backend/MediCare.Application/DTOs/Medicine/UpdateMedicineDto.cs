namespace MediCare.Application.DTOs.Medicine;

public sealed class UpdateMedicineDto
{
    public Guid Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string GenericName { get; set; } = string.Empty;

    public string Manufacturer { get; set; } = string.Empty;

    public decimal UnitPrice { get; set; }

    public int StockQuantity { get; set; }

    public DateTime ExpiryDate { get; set; }
}
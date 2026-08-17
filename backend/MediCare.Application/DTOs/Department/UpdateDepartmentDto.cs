namespace MediCare.Application.DTOs.Department;

public sealed class UpdateDepartmentDto
{
    public Guid Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;
}
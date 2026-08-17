namespace MediCare.Application.DTOs.Auth;

public sealed class LoginResponseDto
{
    public string Token { get; set; } = string.Empty;

    public DateTime Expiration { get; set; }

    public UserDto User { get; set; } = new();

    public IList<string> Roles { get; set; } = new List<string>();
}
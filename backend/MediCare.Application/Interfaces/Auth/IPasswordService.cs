namespace MediCare.Application.Interfaces.Auth;

public interface IPasswordService
{
    bool VerifyPassword(
        string password,
        string passwordHash);

    string HashPassword(
        string password);
}
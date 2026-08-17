namespace MediCare.Application.Common.Models;

public class Result
{
    public bool Succeeded { get; init; }

    public string Message { get; init; } = string.Empty;

    public static Result Success(string message = "Success")
    {
        return new()
        {
            Succeeded = true,
            Message = message
        };
    }

    public static Result Failure(string message)
    {
        return new()
        {
            Succeeded = false,
            Message = message
        };
    }
}
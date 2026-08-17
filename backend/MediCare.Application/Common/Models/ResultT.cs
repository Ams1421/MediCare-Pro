namespace MediCare.Application.Common.Models;

public class Result<T> : Result
{
    public T? Data { get; init; }

    public static Result<T> Success(
        T data,
        string message = "Success")
    {
        return new()
        {
            Succeeded = true,
            Data = data,
            Message = message
        };
    }

    public new static Result<T> Failure(string message)
    {
        return new()
        {
            Succeeded = false,
            Message = message
        };
    }
}
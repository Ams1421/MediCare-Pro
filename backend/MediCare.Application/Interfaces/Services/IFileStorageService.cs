namespace MediCare.Application.Interfaces.Services;

public interface IFileStorageService
{
    Task<string> UploadFileAsync(
        Stream fileStream,
        string fileName,
        string folderName);

    Task DeleteFileAsync(
        string filePath);

    Task<byte[]> DownloadFileAsync(
        string filePath);

    bool FileExists(
        string filePath);
}
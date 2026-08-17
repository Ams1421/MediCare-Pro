using MediCare.Application.Interfaces.Services;

namespace MediCare.Infrastructure.Services.Storage;

public sealed class FileStorageService : IFileStorageService
{
    private readonly string _rootPath;

    public FileStorageService()
    {
        _rootPath = Path.Combine(
            Directory.GetCurrentDirectory(),
            "Uploads");

        if (!Directory.Exists(_rootPath))
        {
            Directory.CreateDirectory(_rootPath);
        }
    }

    public async Task<string> UploadFileAsync(
        Stream fileStream,
        string fileName,
        string folderName)
    {
        var folder = Path.Combine(
            _rootPath,
            folderName);

        if (!Directory.Exists(folder))
        {
            Directory.CreateDirectory(folder);
        }

        var uniqueName =
            $"{Guid.NewGuid()}_{fileName}";

        var filePath =
            Path.Combine(folder, uniqueName);

        using var stream =
            new FileStream(
                filePath,
                FileMode.Create);

        await fileStream.CopyToAsync(stream);

        return filePath;
    }

        public async Task DeleteFileAsync(string filePath)
    {
        if (!File.Exists(filePath))
        {
            return;
        }

        await Task.Run(() => File.Delete(filePath));
    }

    public async Task<byte[]> DownloadFileAsync(string filePath)
    {
        if (!File.Exists(filePath))
        {
            throw new FileNotFoundException(
                "File not found.",
                filePath);
        }

        return await File.ReadAllBytesAsync(filePath);
    }

    public bool FileExists(string filePath)
    {
        return File.Exists(filePath);
    }
}
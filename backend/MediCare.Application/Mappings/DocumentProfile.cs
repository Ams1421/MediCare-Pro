using AutoMapper;
using MediCare.Application.DTOs.Document;
using MediCare.Domain.Entities;
using MediCare.Domain.Enums;

namespace MediCare.Application.Mappings;

public sealed class DocumentProfile : Profile
{
    public DocumentProfile()
    {
        // Entity -> Response DTO
        CreateMap<Document, DocumentDto>()
            .ForMember(
                d => d.PatientName,
                o => o.MapFrom(s => s.Patient.FullName))
            .ForMember(
                d => d.FileType,
                o => o.MapFrom(s => s.DocumentType.ToString()))
            .ForMember(
                d => d.UploadedAt,
                o => o.MapFrom(s => s.CreatedAt));

        // Create DTO -> Entity
        CreateMap<CreateDocumentDto, Document>()
            .ForMember(
                d => d.DocumentType,
                o => o.MapFrom(s =>
                    Enum.Parse<DocumentType>(
                        s.FileType,
                        ignoreCase: true)));

        // Update DTO -> Entity
        CreateMap<UpdateDocumentDto, Document>()
            .ForMember(
                d => d.DocumentType,
                o => o.MapFrom(s =>
                    Enum.Parse<DocumentType>(
                        s.FileType,
                        ignoreCase: true)));
    }
}
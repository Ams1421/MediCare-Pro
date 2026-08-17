# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

# Copy solution and project files
COPY backend/MediCare.slnx backend/
COPY backend/MediCare.API/MediCare.API.csproj backend/MediCare.API/
COPY backend/MediCare.Application/MediCare.Application.csproj backend/MediCare.Application/
COPY backend/MediCare.Domain/MediCare.Domain.csproj backend/MediCare.Domain/
COPY backend/MediCare.Infrastructure/MediCare.Infrastructure.csproj backend/MediCare.Infrastructure/
COPY backend/MediCare.Persistence/MediCare.Persistence.csproj backend/MediCare.Persistence/
COPY backend/MediCare.Shared/MediCare.Shared.csproj backend/MediCare.Shared/

# Restore dependencies
RUN dotnet restore backend/MediCare.API/MediCare.API.csproj

# Copy source code
COPY backend/ backend/

# Publish
RUN dotnet publish backend/MediCare.API/MediCare.API.csproj \
    -c Release \
    -o /app/publish \
    --no-restore

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final

WORKDIR /app

# Copy published application
COPY --from=build /app/publish .

# Render uses port 10000
ENV ASPNETCORE_URLS=http://0.0.0.0:10000

EXPOSE 10000

# Start API
ENTRYPOINT ["dotnet", "MediCare.API.dll"]
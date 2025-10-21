# HackerPulse Backend Run Script
# This script starts the HackerPulse API backend

Write-Host "🚀 Starting HackerPulse Backend..." -ForegroundColor Green

# Navigate to backend directory
Set-Location -Path "src/backend"

# Check if .NET is installed
try {
    $dotnetVersion = dotnet --version
    Write-Host "✅ .NET Version: $dotnetVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ .NET is not installed. Please install .NET 8 SDK first." -ForegroundColor Red
    Write-Host "Download from: https://dotnet.microsoft.com/download/dotnet/8.0" -ForegroundColor Yellow
    exit 1
}

# Restore packages
Write-Host "📦 Restoring packages..." -ForegroundColor Yellow
dotnet restore

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Package restore failed." -ForegroundColor Red
    exit 1
}

# Build the solution
Write-Host "🔨 Building solution..." -ForegroundColor Yellow
dotnet build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed." -ForegroundColor Red
    exit 1
}

# Run the API
Write-Host "🌟 Starting API..." -ForegroundColor Green
Write-Host "📍 API will be available at:" -ForegroundColor Cyan
Write-Host "   HTTP:  http://localhost:5064" -ForegroundColor White
Write-Host "   HTTPS: https://localhost:7042" -ForegroundColor White
Write-Host "   Swagger: https://localhost:7042/swagger" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

dotnet run --project HackerPulse.API

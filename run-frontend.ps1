# HackerPulse Frontend Run Script
# This script starts the HackerPulse Angular frontend

Write-Host "🚀 Starting HackerPulse Frontend..." -ForegroundColor Green

# Navigate to frontend directory
Set-Location -Path "src/frontend"

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js Version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    Write-Host "Download from: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check if npm is installed
try {
    $npmVersion = npm --version
    Write-Host "✅ npm Version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm is not installed. Please install npm first." -ForegroundColor Red
    exit 1
}

# Install packages if node_modules doesn't exist
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing packages..." -ForegroundColor Yellow
    npm install
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Package installation failed." -ForegroundColor Red
        exit 1
    }
}

# Start the development server
Write-Host "🌟 Starting Angular development server..." -ForegroundColor Green
Write-Host "📍 Frontend will be available at:" -ForegroundColor Cyan
Write-Host "   http://localhost:4200" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

npm start

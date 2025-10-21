# HackerPulse Test Runner Script
# This script runs all tests for the HackerPulse project

Write-Host "🧪 Running HackerPulse Tests..." -ForegroundColor Green
Write-Host ""

# Function to run backend tests
function Run-BackendTests {
    Write-Host "🔧 Running Backend Tests..." -ForegroundColor Yellow
    
    Set-Location -Path "src/backend"
    
    # Run tests
    dotnet test --verbosity normal
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Backend tests passed!" -ForegroundColor Green
    } else {
        Write-Host "❌ Backend tests failed!" -ForegroundColor Red
        return $false
    }
    
    Set-Location -Path "../.."
    return $true
}

# Function to run frontend tests
function Run-FrontendTests {
    Write-Host "🎨 Running Frontend Tests..." -ForegroundColor Yellow
    
    Set-Location -Path "src/frontend"
    
    # Check if node_modules exists
    if (-not (Test-Path "node_modules")) {
        Write-Host "📦 Installing packages first..." -ForegroundColor Yellow
        npm install
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "❌ Package installation failed." -ForegroundColor Red
            Set-Location -Path "../.."
            return $false
        }
    }
    
    # Run tests
    npm test -- --watch=false --browsers=ChromeHeadless
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Frontend tests passed!" -ForegroundColor Green
    } else {
        Write-Host "❌ Frontend tests failed!" -ForegroundColor Red
        Set-Location -Path "../.."
        return $false
    }
    
    Set-Location -Path "../.."
    return $true
}

# Main execution
$backendTestsPassed = Run-BackendTests
$frontendTestsPassed = Run-FrontendTests

Write-Host ""
Write-Host "📊 Test Results Summary:" -ForegroundColor Cyan
Write-Host "   Backend Tests:  $(if ($backendTestsPassed) { '✅ PASSED' } else { '❌ FAILED' })" -ForegroundColor $(if ($backendTestsPassed) { 'Green' } else { 'Red' })
Write-Host "   Frontend Tests: $(if ($frontendTestsPassed) { '✅ PASSED' } else { '❌ FAILED' })" -ForegroundColor $(if ($frontendTestsPassed) { 'Green' } else { 'Red' })

if ($backendTestsPassed -and $frontendTestsPassed) {
    Write-Host ""
    Write-Host "🎉 All tests passed! HackerPulse is ready to go!" -ForegroundColor Green
    exit 0
} else {
    Write-Host ""
    Write-Host "⚠️  Some tests failed. Please check the output above." -ForegroundColor Red
    exit 1
}

# HackerPulse - Quick Start Guide

Get HackerPulse running in under 5 minutes!

## Prerequisites

- **.NET 8 SDK** - [Download here](https://dotnet.microsoft.com/download/dotnet/8.0)
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)

## Quick Setup

### 1. Clone and Navigate
```bash
git clone <your-repo-url>
cd HackerPulse
```

### 2. Start Backend
```bash
cd src/backend
dotnet restore
dotnet run --project HackerPulse.API
```
✅ Backend running at `http://localhost:5064`

### 3. Start Frontend (New Terminal)
```bash
cd src/frontend
npm install
npm start
```
✅ Frontend running at `http://localhost:4200`

### 4. Open in Browser
Navigate to `http://localhost:4200` and enjoy! 🎉

## Run Tests

### Backend Tests
```bash
cd src/backend
dotnet test
```

### Frontend Tests
```bash
cd src/frontend
npm test
```

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Kill process using port 5064
netstat -ano | findstr :5064
taskkill /PID <PID_NUMBER> /F
```

**Build errors:**
```bash
# Clean and rebuild
dotnet clean
dotnet restore
dotnet build
```

### Frontend Issues

**npm install fails:**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Angular build errors:**
```bash
# Clear Angular cache
rm -rf .angular/cache
npm run build
```

**Port 4200 in use:**
```bash
# Use different port
npm start -- --port 4201
```

### API Connection Issues

**CORS errors:**
- Ensure backend is running on `http://localhost:5064`
- Check that CORS is configured in `Program.cs`
- Verify frontend is running on `http://localhost:4200`

**API not responding:**
```bash
# Test API directly
curl http://localhost:5064/api/stories?page=1&pageSize=5
```

## Verify Everything Works

1. **Backend Health Check:**
   - Visit `http://localhost:5064/swagger` for API docs
   - Should see Swagger UI with Stories endpoints

2. **Frontend Health Check:**
   - Visit `http://localhost:4200`
   - Should see HackerPulse interface with stories list

3. **End-to-End Test:**
   - Search for a story (e.g., "python")
   - Change page size
   - Navigate between pages
   - Click on a story link

## Common Commands

```bash
# Backend
dotnet run --project HackerPulse.API    # Start API
dotnet test                             # Run tests
dotnet build                            # Build solution

# Frontend
npm start                               # Start dev server
npm test                                # Run tests
npm run build                           # Build for production
npm run watch                           # Build and watch
```

## API Testing

### Using curl
```bash
# Get stories
curl "http://localhost:5064/api/stories?page=1&pageSize=5"

# Search stories
curl "http://localhost:5064/api/stories?q=javascript"

# Get specific story
curl "http://localhost:5064/api/stories/12345"
```

### Using PowerShell
```powershell
# Get stories
Invoke-WebRequest -Uri "http://localhost:5064/api/stories?page=1&pageSize=5"

# Search stories
Invoke-WebRequest -Uri "http://localhost:5064/api/stories?q=javascript"
```

## Production Deployment

### Backend (Azure App Service)
```bash
# Publish
dotnet publish -c Release -o ./publish

# Deploy to Azure
az webapp deployment source config-zip \
  --resource-group myResourceGroup \
  --name myAppName \
  --src ./publish.zip
```

### Frontend (Azure Static Web Apps)
```bash
# Build
npm run build

# Deploy (using Azure CLI)
az staticwebapp create \
  --name hackerpulse-frontend \
  --resource-group myResourceGroup \
  --source https://github.com/yourusername/hackerpulse \
  --location "Central US" \
  --branch main \
  --app-location "/src/frontend" \
  --output-location "dist"
```

## Mobile Testing

The app is fully responsive and works on mobile devices:
- Open `http://localhost:4200` on your phone
- Test search, pagination, and story links
- UI adapts to mobile screens automatically

## Debug Mode

### Backend Debugging
```bash
# Run with detailed logging
dotnet run --project HackerPulse.API --environment Development --verbosity detailed
```

### Frontend Debugging
```bash
# Run with source maps
npm start -- --source-map
```

## Performance Tips

1. **Backend:**
   - Stories are cached for 5 minutes
   - First load may be slow (fetching from Hacker News API)
   - Subsequent requests are fast

2. **Frontend:**
   - Uses lazy loading for pagination
   - Search is client-side for speed
   - Images and assets are optimized

## Security Notes

- Backend runs in Development mode by default
- CORS is configured for localhost only
- No authentication required for demo
- HTTPS available on port 7042

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review the [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for architecture overview
- Look at the test files for usage examples
- Check the Swagger UI for API documentation

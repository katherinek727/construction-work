# Construction Work Journal - Launch Script
# One-click launch for Windows systems

Write-Host "🏗️ Construction Work Journal - Launch Script" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan

# Check if Docker is running
Write-Host "Checking Docker status..." -ForegroundColor Yellow
try {
    $dockerInfo = docker info 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Docker is running" -ForegroundColor Green
    } else {
        Write-Host "❌ Docker is not running or not installed" -ForegroundColor Red
        Write-Host "Please install Docker Desktop from: https://www.docker.com/products/docker-desktop/" -ForegroundColor Yellow
        exit 1
    }
} catch {
    Write-Host "❌ Docker is not installed" -ForegroundColor Red
    Write-Host "Please install Docker Desktop from: https://www.docker.com/products/docker-desktop/" -ForegroundColor Yellow
    exit 1
}

# Stop any existing containers
Write-Host "`nCleaning up existing containers..." -ForegroundColor Yellow
docker-compose down 2>$null
Write-Host "✅ Cleaned up existing containers" -ForegroundColor Green

# Build and start services
Write-Host "`nBuilding and starting services..." -ForegroundColor Yellow
Write-Host "This may take a few minutes on first run..." -ForegroundColor Yellow

# Start services in detached mode
docker-compose up -d --build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Services started successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to start services" -ForegroundColor Red
    Write-Host "Check the logs with: docker-compose logs" -ForegroundColor Yellow
    exit 1
}

# Wait for services to be ready
Write-Host "`nWaiting for services to be ready..." -ForegroundColor Yellow

$maxAttempts = 30
$attempt = 1
$backendReady = $false
$frontendReady = $false

while ($attempt -le $maxAttempts -and (-not $backendReady -or -not $frontendReady)) {
    Write-Host "Attempt $attempt/$maxAttempts..." -ForegroundColor Gray
    
    # Check backend
    if (-not $backendReady) {
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:3000/api/health" -TimeoutSec 2 -ErrorAction SilentlyContinue
            if ($response.StatusCode -eq 200) {
                $backendReady = $true
                Write-Host "  ✅ Backend API is ready" -ForegroundColor Green
            }
        } catch {
            # Backend not ready yet
        }
    }
    
    # Check frontend
    if (-not $frontendReady) {
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:5173" -TimeoutSec 2 -ErrorAction SilentlyContinue
            if ($response.StatusCode -eq 200) {
                $frontendReady = $true
                Write-Host "  ✅ Frontend is ready" -ForegroundColor Green
            }
        } catch {
            # Frontend not ready yet
        }
    }
    
    if (-not $backendReady -or -not $frontendReady) {
        Start-Sleep -Seconds 2
        $attempt++
    }
}

if (-not $backendReady -or -not $frontendReady) {
    Write-Host "❌ Services did not start within expected time" -ForegroundColor Red
    Write-Host "Check logs with: docker-compose logs" -ForegroundColor Yellow
    exit 1
}

# Initialize database (first time only)
Write-Host "`nInitializing database..." -ForegroundColor Yellow
try {
    docker exec construction-work-journal-backend npx prisma generate 2>$null
    docker exec construction-work-journal-backend npx prisma db push 2>$null
    Write-Host "✅ Database initialized" -ForegroundColor Green
} catch {
    Write-Host "⚠ Database initialization may have issues, but application should still work" -ForegroundColor Yellow
}

# Display success message
Write-Host "`n🎉 Construction Work Journal is now running!" -ForegroundColor Green
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "`n🌐 Access URLs:" -ForegroundColor White
Write-Host "  Frontend Application:  http://localhost:5173" -ForegroundColor Cyan
Write-Host "  Backend API:           http://localhost:3000/api" -ForegroundColor Cyan
Write-Host "  API Health Check:      http://localhost:3000/api/health" -ForegroundColor Cyan
Write-Host "  Prisma Studio (DB UI): http://localhost:5555 (run: docker exec construction-work-journal-backend npx prisma studio)" -ForegroundColor Cyan

Write-Host "`n🔧 Management Commands:" -ForegroundColor White
Write-Host "  View logs:             docker-compose logs -f" -ForegroundColor Gray
Write-Host "  Stop services:         docker-compose down" -ForegroundColor Gray
Write-Host "  Restart services:      docker-compose restart" -ForegroundColor Gray
Write-Host "  Rebuild containers:    docker-compose up -d --build" -ForegroundColor Gray

Write-Host "`n📋 Quick Start:" -ForegroundColor White
Write-Host "  1. Open http://localhost:5173 in your browser" -ForegroundColor Gray
Write-Host "  2. Click 'Add Work Entry' to create your first entry" -ForegroundColor Gray
Write-Host "  3. Use filters to find specific work entries" -ForegroundColor Gray
Write-Host "  4. Check the dashboard for statistics" -ForegroundColor Gray

Write-Host "`n📚 Documentation:" -ForegroundColor White
Write-Host "  - README.md: Project overview" -ForegroundColor Gray
Write-Host "  - SETUP_GUIDE.md: Detailed setup instructions" -ForegroundColor Gray
Write-Host "  - QUICK_START.md: Rapid onboarding guide" -ForegroundColor Gray

Write-Host "`n🛑 To stop the application:" -ForegroundColor White
Write-Host "  Press Ctrl+C in this window, or run: docker-compose down" -ForegroundColor Gray

Write-Host "`n🏗️ Happy Building! 🏗️" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan

# Keep script running to show logs
Write-Host "`n📋 Showing recent logs (Ctrl+C to stop):" -ForegroundColor Yellow
docker-compose logs --tail=20

# Option to follow logs
$choice = Read-Host "`nFollow logs? (y/n)"
if ($choice -eq 'y' -or $choice -eq 'Y') {
    docker-compose logs -f
}
@echo off
echo.
echo ======================================================
echo  🏗️  Construction Work Journal - Launch Script
echo ======================================================
echo.

REM Check if Docker is running
echo Checking Docker status...
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running or not installed
    echo Please install Docker Desktop from: https://www.docker.com/products/docker-desktop/
    pause
    exit /b 1
)
echo ✅ Docker is running

REM Stop any existing containers
echo.
echo Cleaning up existing containers...
docker-compose down >nul 2>&1
echo ✅ Cleaned up existing containers

REM Build and start services
echo.
echo Building and starting services...
echo This may take a few minutes on first run...
docker-compose up -d --build

if %errorlevel% neq 0 (
    echo ❌ Failed to start services
    echo Check the logs with: docker-compose logs
    pause
    exit /b 1
)
echo ✅ Services started successfully

REM Wait for services to be ready
echo.
echo Waiting for services to be ready...
set maxAttempts=30
set attempt=1
set backendReady=0
set frontendReady=0

:waitLoop
if %attempt% gtr %maxAttempts% goto :servicesNotReady

echo Attempt %attempt%/%maxAttempts%...

REM Check backend
if %backendReady% equ 0 (
    curl -s -o nul -w "%%{http_code}" http://localhost:3000/api/health > backend_status.txt 2>nul
    set /p backendStatus=<backend_status.txt
    if "%backendStatus%"=="200" (
        set backendReady=1
        echo   ✅ Backend API is ready
    )
    del backend_status.txt >nul 2>&1
)

REM Check frontend
if %frontendReady% equ 0 (
    curl -s -o nul -w "%%{http_code}" http://localhost:5173 > frontend_status.txt 2>nul
    set /p frontendStatus=<frontend_status.txt
    if "%frontendStatus%"=="200" (
        set frontendReady=1
        echo   ✅ Frontend is ready
    )
    del frontend_status.txt >nul 2>&1
)

if %backendReady% equ 0 goto :notReady
if %frontendReady% equ 0 goto :notReady
goto :servicesReady

:notReady
timeout /t 2 /nobreak >nul
set /a attempt+=1
goto :waitLoop

:servicesNotReady
echo ❌ Services did not start within expected time
echo Check logs with: docker-compose logs
pause
exit /b 1

:servicesReady
REM Initialize database
echo.
echo Initializing database...
docker exec construction-work-journal-backend npx prisma generate >nul 2>&1
docker exec construction-work-journal-backend npx prisma db push >nul 2>&1
echo ✅ Database initialized

REM Display success message
echo.
echo ======================================================
echo  🎉 Construction Work Journal is now running!
echo ======================================================
echo.
echo 🌐 Access URLs:
echo   Frontend Application:  http://localhost:5173
echo   Backend API:           http://localhost:3000/api
echo   API Health Check:      http://localhost:3000/api/health
echo.
echo 🔧 Management Commands:
echo   View logs:             docker-compose logs -f
echo   Stop services:         docker-compose down
echo   Restart services:      docker-compose restart
echo   Rebuild containers:    docker-compose up -d --build
echo.
echo 📋 Quick Start:
echo   1. Open http://localhost:5173 in your browser
echo   2. Click 'Add Work Entry' to create your first entry
echo   3. Use filters to find specific work entries
echo   4. Check the dashboard for statistics
echo.
echo 🛑 To stop the application:
echo   Close this window, or run: docker-compose down
echo.
echo ======================================================
echo  🏗️  Happy Building! 🏗️
echo ======================================================
echo.

REM Show recent logs
echo Showing recent logs...
docker-compose logs --tail=20

echo.
set /p followLogs=Follow logs? (y/n): 
if /i "%followLogs%"=="y" (
    docker-compose logs -f
)

pause
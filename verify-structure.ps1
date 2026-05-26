# Construction Work Journal - Structure Verification Script
# This script verifies that all required files and directories exist

Write-Host "🔍 Verifying Construction Work Journal Structure" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan

# Required files and directories
$requiredStructure = @(
    # Root files
    "README.md",
    "SETUP_GUIDE.md", 
    "QUICK_START.md",
    "docker-compose.yml",
    "docker-compose.prod.yml",
    "nginx.conf",
    "test-application.sh",
    
    # Backend structure
    "backend/package.json",
    "backend/package-lock.json",
    "backend/tsconfig.json",
    "backend/.env",
    "backend/Dockerfile",
    "backend/Dockerfile.prod",
    "backend/prisma/schema.prisma",
    "backend/scripts/seed.ts",
    "backend/src/index.ts",
    "backend/src/lib/prisma.ts",
    "backend/src/lib/validation.ts",
    "backend/src/types/index.ts",
    "backend/src/controllers/workEntryController.ts",
    "backend/src/controllers/workTypeController.ts",
    "backend/src/routes/workEntries.ts",
    "backend/src/routes/workTypes.ts",
    "backend/src/middleware/errorHandler.ts",
    "backend/src/middleware/notFound.ts",
    
    # Frontend structure
    "frontend/package.json",
    "frontend/package-lock.json",
    "frontend/vite.config.ts",
    "frontend/tailwind.config.js",
    "frontend/postcss.config.js",
    "frontend/.env",
    "frontend/Dockerfile",
    "frontend/Dockerfile.prod",
    "frontend/index.html",
    "frontend/src/App.tsx",
    "frontend/src/main.tsx",
    "frontend/src/index.css",
    "frontend/src/types/index.ts",
    "frontend/src/lib/api.ts",
    "frontend/src/lib/queryClient.ts",
    "frontend/src/hooks/useWorkEntries.ts",
    "frontend/src/pages/WorkEntriesPage.tsx",
    "frontend/src/components/Layout/Header.tsx",
    "frontend/src/components/Layout/Footer.tsx",
    "frontend/src/components/UI/Button.tsx",
    "frontend/src/components/UI/Input.tsx",
    "frontend/src/components/UI/Select.tsx",
    "frontend/src/components/WorkEntry/WorkEntryForm.tsx",
    "frontend/src/components/WorkEntry/WorkEntryTable.tsx"
)

$missingFiles = @()
$presentFiles = @()

Write-Host "Checking required files and directories..." -ForegroundColor Yellow

foreach ($file in $requiredStructure) {
    if (Test-Path $file) {
        $presentFiles += $file
        Write-Host "  ✓ $file" -ForegroundColor Green
    } else {
        $missingFiles += $file
        Write-Host "  ✗ $file" -ForegroundColor Red
    }
}

Write-Host "`n📊 Verification Summary:" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "Total files checked: $($requiredStructure.Count)" -ForegroundColor White
Write-Host "Files present: $($presentFiles.Count)" -ForegroundColor Green
Write-Host "Files missing: $($missingFiles.Count)" -ForegroundColor Red

if ($missingFiles.Count -gt 0) {
    Write-Host "`n❌ Missing files:" -ForegroundColor Red
    foreach ($file in $missingFiles) {
        Write-Host "  - $file" -ForegroundColor Red
    }
    exit 1
} else {
    Write-Host "`n✅ All required files are present!" -ForegroundColor Green
}

# Check Git status
Write-Host "`n🔍 Checking Git status..." -ForegroundColor Yellow
$gitStatus = git status --porcelain
if ($gitStatus) {
    Write-Host "⚠ Uncommitted changes detected:" -ForegroundColor Yellow
    $gitStatus | ForEach-Object { Write-Host "  $_" -ForegroundColor Yellow }
} else {
    Write-Host "✅ Git repository is clean" -ForegroundColor Green
}

# Check commit history
Write-Host "`n📜 Git commit history:" -ForegroundColor Yellow
git log --oneline -5

# Check file sizes
Write-Host "`n📁 Project size overview:" -ForegroundColor Yellow
$totalSize = (Get-ChildItem -Recurse -File | Measure-Object -Property Length -Sum).Sum / 1MB
Write-Host "Total project size: $([math]::Round($totalSize, 2)) MB" -ForegroundColor White

# Backend size
$backendSize = (Get-ChildItem -Path "backend" -Recurse -File | Measure-Object -Property Length -Sum).Sum / 1MB
Write-Host "Backend size: $([math]::Round($backendSize, 2)) MB" -ForegroundColor White

# Frontend size
$frontendSize = (Get-ChildItem -Path "frontend" -Recurse -File | Measure-Object -Property Length -Sum).Sum / 1MB
Write-Host "Frontend size: $([math]::Round($frontendSize, 2)) MB" -ForegroundColor White

# Node modules check
Write-Host "`n📦 Checking dependencies..." -ForegroundColor Yellow
if (Test-Path "backend/node_modules") {
    $backendModules = (Get-ChildItem -Path "backend/node_modules" -Directory).Count
    Write-Host "Backend dependencies: $backendModules packages" -ForegroundColor Green
} else {
    Write-Host "Backend dependencies: Not installed" -ForegroundColor Yellow
}

if (Test-Path "frontend/node_modules") {
    $frontendModules = (Get-ChildItem -Path "frontend/node_modules" -Directory).Count
    Write-Host "Frontend dependencies: $frontendModules packages" -ForegroundColor Green
} else {
    Write-Host "Frontend dependencies: Not installed" -ForegroundColor Yellow
}

# TypeScript files count
Write-Host "`n📝 TypeScript statistics:" -ForegroundColor Yellow
$tsFiles = Get-ChildItem -Recurse -Filter "*.ts" -File
$tsxFiles = Get-ChildItem -Recurse -Filter "*.tsx" -File
Write-Host "TypeScript files (.ts): $($tsFiles.Count)" -ForegroundColor White
Write-Host "TypeScript React files (.tsx): $($tsxFiles.Count)" -ForegroundColor White
Write-Host "Total TypeScript files: $($tsFiles.Count + $tsxFiles.Count)" -ForegroundColor White

# Lines of code estimation
Write-Host "`n📊 Lines of code estimation:" -ForegroundColor Yellow
$totalLines = 0
Get-ChildItem -Recurse -Include "*.ts", "*.tsx", "*.js", "*.jsx", "*.css", "*.json", "*.md", "*.yml", "*.yaml" -File | ForEach-Object {
    $lines = (Get-Content $_ | Measure-Object -Line).Lines
    $totalLines += $lines
}
Write-Host "Estimated total lines of code: $totalLines" -ForegroundColor White

Write-Host "`n🎉 Structure verification completed!" -ForegroundColor Green
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "Next steps:" -ForegroundColor White
Write-Host "1. Review the structure summary above" -ForegroundColor White
Write-Host "2. Run: docker-compose up" -ForegroundColor White
Write-Host "3. Open: http://localhost:5173" -ForegroundColor White
Write-Host "4. Test the application functionality" -ForegroundColor White
Write-Host "`nConstruction Work Journal is ready for use!" -ForegroundColor Cyan
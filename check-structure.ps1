# Simple structure check for Construction Work Journal

Write-Host "Checking Construction Work Journal Structure..."
Write-Host "=============================================="

# Check key directories
$directories = @("backend", "frontend", "backend/src", "frontend/src", "backend/prisma", "frontend/src/components")
foreach ($dir in $directories) {
    if (Test-Path $dir) {
        Write-Host "✓ $dir" -ForegroundColor Green
    } else {
        Write-Host "✗ $dir" -ForegroundColor Red
    }
}

Write-Host "`nChecking key files..." -ForegroundColor Yellow

# Check key files
$keyFiles = @(
    "docker-compose.yml",
    "README.md",
    "backend/package.json",
    "backend/src/index.ts",
    "backend/prisma/schema.prisma",
    "frontend/package.json",
    "frontend/src/App.tsx",
    "frontend/src/main.tsx"
)

$missing = @()
foreach ($file in $keyFiles) {
    if (Test-Path $file) {
        Write-Host "✓ $file" -ForegroundColor Green
    } else {
        Write-Host "✗ $file" -ForegroundColor Red
        $missing += $file
    }
}

Write-Host "`n=============================================="
if ($missing.Count -eq 0) {
    Write-Host "✅ All key files and directories are present!" -ForegroundColor Green
    Write-Host "`nThe application is ready to launch." -ForegroundColor Cyan
    Write-Host "Run: docker-compose up" -ForegroundColor White
    Write-Host "Or: .\launch.ps1" -ForegroundColor White
} else {
    Write-Host "❌ Missing $($missing.Count) key files" -ForegroundColor Red
    Write-Host "`nMissing files:" -ForegroundColor Yellow
    foreach ($file in $missing) {
        Write-Host "  - $file" -ForegroundColor Yellow
    }
}

Write-Host "`n=============================================="
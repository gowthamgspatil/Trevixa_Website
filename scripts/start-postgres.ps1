# Start Postgres via Docker Compose and wait until healthy
param(
    [string]$ComposeFile = "docker-compose.prod.yml",
    [int]$TimeoutSeconds = 120
)

Write-Host "Starting Postgres with Docker Compose..."

# Ensure Docker is available
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Error "Docker is not installed or not in PATH. Install Docker Desktop and retry."
    exit 1
}

# Move to repo root
Push-Location "$PSScriptRoot\.."

# Start postgres service
$up = docker compose -f $ComposeFile up -d postgres
if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to start Postgres via Docker Compose."
    Pop-Location
    exit 1
}

Write-Host "Waiting for Postgres to become healthy..."

$start = Get-Date
$healthy = $false
while ((Get-Date) - $start -lt (New-TimeSpan -Seconds $TimeoutSeconds)) {
    $status = docker inspect --format '{{.State.Health.Status}}' trevixa-postgres 2>$null
    if ($status -eq "healthy") { $healthy = $true; break }
    Start-Sleep -Seconds 3
}

if (-not $healthy) {
    Write-Error "Postgres did not become healthy within $TimeoutSeconds seconds."
    Pop-Location
    exit 1
}

Write-Host "Postgres is healthy. Connection info:"
Write-Host " Host: localhost"
Write-Host " Port: 5432"
Write-Host " User: postgres (or value in .env DB_USER)"
Write-Host " DB: trevixa (or value in .env DB_NAME)"

Pop-Location

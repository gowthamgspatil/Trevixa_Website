param(
  [int]$FrontendPort = $env:FRONTEND_PORT -as [int] -or 8080,
  [int]$BackendPort = $env:BACKEND_PORT -as [int] -or 5000
)

Write-Host "Checking frontend on http://localhost:$FrontendPort/ ..."
try {
  $status = (Invoke-WebRequest -Uri "http://localhost:$FrontendPort/" -UseBasicParsing -TimeoutSec 3).StatusCode
  Write-Host "Frontend status:" $status
} catch {
  Write-Host "Frontend unreachable"
}

Write-Host "Checking backend health on http://localhost:$BackendPort/api/health ..."
try {
  $resp = Invoke-WebRequest -Uri "http://localhost:$BackendPort/api/health" -UseBasicParsing -TimeoutSec 3
  Write-Host "Backend status:" $resp.StatusCode
  Write-Host $resp.Content
} catch {
  Write-Host "Backend unreachable"
}

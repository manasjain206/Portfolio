# Preview the portfolio at http://localhost:8000
Set-Location -Path $PSScriptRoot
Write-Host ""
Write-Host "  Serving at http://localhost:8000  (Ctrl+C to stop)" -ForegroundColor Yellow
Write-Host ""
if (Get-Command python -ErrorAction SilentlyContinue)      { Start-Process "http://localhost:8000"; python -m http.server 8000 }
elseif (Get-Command py -ErrorAction SilentlyContinue)      { Start-Process "http://localhost:8000"; py -m http.server 8000 }
elseif (Get-Command npx -ErrorAction SilentlyContinue)     { Start-Process "http://localhost:8000"; npx --yes serve -l 8000 . }
else {
  Write-Host "  No Python or Node found. Open index.html directly instead." -ForegroundColor Red
  Read-Host "Press Enter to close"
}

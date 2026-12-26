# Publish the portfolio to GitHub Pages.
# Right-click this file -> Run with PowerShell.

$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot

function Fail($msg) { Write-Host "`n  $msg`n" -ForegroundColor Red; Read-Host "Press Enter to close"; exit 1 }

Write-Host ""
Write-Host "  Portfolio deploy" -ForegroundColor Yellow
Write-Host "  ----------------"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Fail "git is not installed. Get it from https://git-scm.com/download/win and run this again."
}

if (-not (Test-Path ".git")) {
  Write-Host "  Setting up the repository for the first time..."
  git init -q
  git branch -M main
}

$remote = (git remote get-url origin 2>$null)
if (-not $remote) {
  $default = "https://github.com/manasjain206/Portfolio.git"
  Write-Host ""
  Write-Host "  Linking the GitHub repository."
  $url = Read-Host "  Repository URL (Enter for $default)"
  if (-not $url) { $url = $default }
  git remote add origin $url
  $remote = $url
}

$msg = Read-Host "  What changed? (Enter for 'Update portfolio')"
if (-not $msg) { $msg = "Update portfolio" }

git add -A
$staged = git diff --cached --name-only
if (-not $staged) {
  Write-Host "  Nothing has changed since the last deploy." -ForegroundColor DarkGray
} else {
  git commit -q -m $msg
  Write-Host "  Committed: $msg"
}

Write-Host "  Pushing to $remote ..."
git push -u origin main
if ($LASTEXITCODE -ne 0) { Fail "Push failed. Check your GitHub sign-in and that the repository URL is right." }

Write-Host ""
Write-Host "  Done. The live site updates in about a minute." -ForegroundColor Green
Write-Host "  https://manasjain206.github.io/Portfolio/" -ForegroundColor Yellow
Write-Host "  First time only: GitHub -> Settings -> Pages -> Source: Deploy from a branch, Branch: main, Folder: / (root)."
Write-Host ""
Read-Host "Press Enter to close"

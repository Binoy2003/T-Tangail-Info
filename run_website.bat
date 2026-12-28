@echo off
cd /d "%~dp0"
title T-Tangail Info
echo Starting T-Tangail Info at http://localhost:5050

where node >nul 2>nul
if not errorlevel 1 (
    node serve.js
    goto end
)

python --version >nul 2>nul
if not errorlevel 1 (
    python serve.py
    goto end
)

echo Node.js or Python was not found. Opening the page directly.
start "" "index.html"

:end
pause

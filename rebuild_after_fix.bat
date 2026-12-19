@echo off
chcp 65001 > nul
title Swick Build Script (Elevated)
color 0A

:: Check for administrator privileges
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo Requesting Administrator privileges to allow symbolic links...
    powershell -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)

echo ============================================================
echo   Swick Accounting - Rebuild Script (Running as Admin)
echo ============================================================
echo.

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto NO_NODE

set "PATH=%PATH%;C:\Users\user\.cargo\bin"

echo [1/3] Cleaning temp directories...
rmdir /s /q dist >nul 2>&1
rmdir /s /q src-tauri\target >nul 2>&1

echo [2/3] Building Tauri version...
call npx tauri build
if errorlevel 1 goto TAURI_FAIL
echo Tauri build succeeded!
goto BUILD_ELECTRON

:TAURI_FAIL
echo Tauri build failed or Rust not configured. Trying Electron build...

:BUILD_ELECTRON
echo [3/3] Building Electron version...
set "CSC_IDENTITY_AUTO_DISCOVERY=false"
call npx vite build
if errorlevel 1 goto VITE_FAIL

call npx electron-builder --win nsis msi
if errorlevel 1 goto ELECTRON_FAIL

echo ============================================================
echo   SUCCESS!
echo   Electron build in: release
echo   Tauri build in: src-tauri/target/release/bundle
echo ============================================================
pause
exit /b 0

:NO_NODE
echo [ERROR] Node.js is not installed or not in PATH!
pause
exit /b 1

:VITE_FAIL
echo [ERROR] Vite build failed!
pause
exit /b 1

:ELECTRON_FAIL
echo [ERROR] Electron packaging failed!
pause
exit /b 1

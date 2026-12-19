@echo off
title Starting Swick Accounting...
echo.
echo ======================================================
echo   Launching Swick Accounting App...
echo ======================================================
echo.

:: Ensure we are in the correct directory
cd /d "%~dp0"

:: Killing any old vite processes that might be hanging
echo [1/3] Preparing environment...
taskkill /f /im node.exe >nul 2>&1

:: Start the development server
echo [2/3] Starting local server on port 5001 and sharing on network...
start /min "Swick Server" cmd /c "npx vite --port 5001 --host 0.0.0.0"

:: Wait for Vite to initialize
timeout /t 5 /nobreak > nul

:: Get Local IP Address
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| find "IPv4 Address"') do (
    set LOCAL_IP=%%a
    goto :found_ip
)
:found_ip
set LOCAL_IP=%LOCAL_IP: =%

:: Open the browser
echo [3/3] Opening browser at http://localhost:5001...
echo.
echo ------------------------------------------------------
echo   SHARE ON NETWORK:
echo   Link: http://%LOCAL_IP%:5001
echo ------------------------------------------------------
echo.
start http://localhost:5001

echo.
echo ======================================================
echo   SWICK ACCOUNTING STARTED!
echo ======================================================
echo.
timeout /t 3 > nul
exit

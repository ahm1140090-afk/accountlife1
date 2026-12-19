@echo off
title Create Swick Accounting Shortcut
echo.
echo ======================================================
echo   CREATING DESKTOP SHORTCUT...
echo ======================================================
echo.

set TARGET_PATH=g:\Swick\release\win-unpacked\SwickAccounting.exe
set SHORTCUT_NAME=Swick Accounting.lnk

if not exist "%TARGET_PATH%" (
    echo [ERROR] Could not find the executable at: %TARGET_PATH%
    echo Please make sure you have built the application first.
    pause
    exit /b
)

set SCRIPT="%TEMP%\%RANDOM%-%RANDOM%.vbs"
echo Set oWS = WScript.CreateObject("WScript.Shell") >> %SCRIPT%
echo sLinkFile = "%USERPROFILE%\Desktop\%SHORTCUT_NAME%" >> %SCRIPT%
echo Set oLink = oWS.CreateShortcut(sLinkFile) >> %SCRIPT%
echo oLink.TargetPath = "%TARGET_PATH%" >> %SCRIPT%
echo oLink.WorkingDirectory = "g:\Swick\release\win-unpacked" >> %SCRIPT%
echo oLink.Description = "Swick Accounting Native Desktop App" >> %SCRIPT%
echo oLink.Save >> %SCRIPT%

cscript /nologo %SCRIPT%
del %SCRIPT%

echo.
echo ======================================================
echo   SUCCESS: Shortcut created on your Desktop!
echo ======================================================
echo.
pause

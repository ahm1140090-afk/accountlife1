@echo off
title Fix Swick Shortcut
echo.
echo ======================================================
echo   REPAIRING SWICK ACCOUNTING SHORTCUT...
echo ======================================================
echo.

:: Remove old shortcut if exists
if exist "%USERPROFILE%\Desktop\Swick Accounting.lnk" del "%USERPROFILE%\Desktop\Swick Accounting.lnk"

set SCRIPT="%TEMP%\%RANDOM%-%RANDOM%.vbs"
echo Set oWS = WScript.CreateObject("WScript.Shell") >> %SCRIPT%
echo sLinkFile = "%USERPROFILE%\Desktop\Swick Accounting.lnk" >> %SCRIPT%
echo Set oLink = oWS.CreateShortcut(sLinkFile) >> %SCRIPT%
echo oLink.TargetPath = "http://localhost:5001" >> %SCRIPT%
echo oLink.Description = "Swick Accounting Application" >> %SCRIPT%
echo oLink.Save >> %SCRIPT%

cscript /nologo %SCRIPT%
del %SCRIPT%

echo.
echo ======================================================
echo   SUCCESS: Shortcut fixed! (Port: 5001)
echo ======================================================
echo.
pause

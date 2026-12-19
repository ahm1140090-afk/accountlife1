@echo off
set "PATH=%PATH%;C:\Users\user\.cargo\bin"
echo Building Tauri...
call npx tauri build
echo.
echo Building Electron (NSIS, MSI)...
set "CSC_IDENTITY_AUTO_DISCOVERY=false"
call npx electron-builder --win nsis msi

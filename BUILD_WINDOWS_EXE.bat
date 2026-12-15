@echo off
title Brahmani Milk Dairy, Gundau - Windows 10/11 EXE Builder
echo ============================================================
echo   Brahmani Milk Dairy, Gundau - Windows Desktop Builder
echo   Supports Windows 10 & Windows 11 (Installer + Portable)
echo ============================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found! Please install Node.js LTS from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/3] Installing project and Electron dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
)

echo [2/3] Building React + TypeScript + Vite production bundle...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed.
    pause
    exit /b 1
)

echo [3/3] Packaging Windows Installer EXE & Portable EXE...
call npx electron-builder --config electron-builder.json --win
if %errorlevel% neq 0 (
    echo [ERROR] Windows EXE packaging failed.
    pause
    exit /b 1
)

echo.
echo ============================================================
echo   SUCCESS! Windows 10/11 EXE files created in "release" folder:
echo   1. Installer EXE (creates Desktop & Start Menu shortcuts)
echo   2. Brahmani_Milk_Dairy_Gundau_Portable.exe
echo ============================================================
pause

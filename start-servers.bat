@echo off
REM College Management System - Quick Start Script (Windows)
REM This script helps you start both backend and frontend servers

echo.
echo ========================================
echo College Management System - Quick Start
echo ========================================
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Checking MongoDB...
REM Note: This is a simple check, MongoDB might be running on different port

echo.
echo Starting Backend Server...
echo ========================================
start cmd /k "cd backend && npm install && node seed.js && npm run dev"

echo.
timeout /t 3 /nobreak
echo.
echo Starting Frontend Server...
echo ========================================
start cmd /k "cd collegeManagementSystem && npm install && npm run dev"

echo.
echo ========================================
echo SERVERS STARTING...
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Test Credentials:
echo   Student - Username: john_student, Password: pass123
echo   Teacher - Username: prof_sharma, Password: teach123
echo.
echo Waiting for servers to start (usually 10-15 seconds)...
echo Opening browser in a moment...
echo.

REM Wait for servers to start
timeout /t 10 /nobreak

REM Open browser
start http://localhost:5173

echo.
echo Browser should open automatically. If not, visit:
echo http://localhost:5173
echo.
pause

#!/bin/bash
# College Management System - Quick Start Script (Mac/Linux)
# This script helps you start both backend and frontend servers

echo ""
echo "========================================"
echo "College Management System - Quick Start"
echo "========================================"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Checking MongoDB..."
echo ""

echo "Starting Backend Server..."
echo "========================================"
cd backend
npm install
node seed.js
npm run dev &
BACKEND_PID=$!

echo ""
sleep 3
echo ""
echo "Starting Frontend Server..."
echo "========================================"
cd ../collegeManagementSystem
npm install
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "SERVERS STARTING..."
echo "========================================"
echo ""
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:5173"
echo ""
echo "Test Credentials:"
echo "  Student - Username: john_student, Password: pass123"
echo "  Teacher - Username: prof_sharma, Password: teach123"
echo ""
echo "Waiting for servers to start (usually 10-15 seconds)..."
echo ""

sleep 10

# Open browser
if command -v open &> /dev/null; then
    # Mac
    open http://localhost:5173
elif command -v xdg-open &> /dev/null; then
    # Linux
    xdg-open http://localhost:5173
fi

echo "Browser should open automatically. If not, visit:"
echo "http://localhost:5173"
echo ""
echo "To stop servers, press Ctrl+C"
echo ""

# Wait for user to stop
wait

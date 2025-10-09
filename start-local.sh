#!/bin/bash

echo "🚗 Starting Car Price Prediction Platform Locally"
echo "=================================================="

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping services..."
    kill $BACKEND_PID $FRONTEND_PID $DOCS_PID 2>/dev/null
    exit 0
}

# Set trap to cleanup on Ctrl+C
trap cleanup SIGINT

# Install Backend Requirements
echo "📦 Installing Backend Requirements..."
cd backend
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt
else
    echo "⚠️  requirements.txt not found in backend/"
fi
cd ..

# Install Frontend Requirements
echo "📦 Installing Frontend Requirements..."
cd frontend
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt
else
    pip install flask
fi
cd ..

echo ""

# Start Backend API
echo "🚀 Starting Backend API (Port 5002)..."
cd backend
python3 app.py &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 2

# Start Documentation Service
echo "📚 Starting Documentation Service (Port 5004)..."
cd backend
python3 app_swagger.py &
DOCS_PID=$!
cd ..

# Wait a moment for docs to start
sleep 2

# Start Frontend
echo "🎨 Starting Frontend Web Interface (Port 3000)..."
cd frontend
python3 app.py &
FRONTEND_PID=$!
cd ..

# Wait for services to initialize
sleep 3

echo ""
echo "✅ All services started successfully!"
echo ""
echo "🌐 Access Points:"
echo "   • Web Application: http://localhost:3000"
echo "   • Backend API: http://localhost:5002"
echo "   • API Documentation: http://localhost:5004/docs-menu"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Keep script running
wait
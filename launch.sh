#!/bin/bash

echo "🎰 Starting Creator Capital Alignment Slots..."
echo "Opening game in your default browser..."

# Try to start a local server
if command -v python3 &> /dev/null; then
    echo "Starting Python server on http://localhost:8000"
    python3 -m http.server 8000 &
    sleep 2
    open http://localhost:8000
elif command -v python &> /dev/null; then
    echo "Starting Python server on http://localhost:8000"
    python -m http.server 8000 &
    sleep 2
    open http://localhost:8000
else
    echo "No Python found. Opening file directly..."
    open index.html
fi

echo "🎯 Game is ready! Start spinning to discover your alignment!"

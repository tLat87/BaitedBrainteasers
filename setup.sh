#!/bin/bash

echo "🎣 Setting up Baited Fishin' Brainteasers..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Install iOS dependencies if on macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🍎 Installing iOS dependencies..."
    cd ios && pod install && cd ..
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install iOS dependencies"
        exit 1
    fi
    
    echo "✅ iOS dependencies installed successfully"
fi

echo ""
echo "🎉 Setup complete! You can now run the app:"
echo ""
echo "For Android: npm run android"
echo "For iOS: npm run ios"
echo ""
echo "Don't forget to replace the placeholder image paths with actual images!"
echo ""
echo "Happy fishing! 🎣"


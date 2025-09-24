#!/bin/bash

echo "🔧 Fixing CocoaPods permissions..."

# Fix permissions for CocoaPods cache
sudo chown -R $(whoami) ~/Library/Caches/CocoaPods
sudo chown -R $(whoami) ~/.cocoapods

# Fix permissions for the project
sudo chown -R $(whoami) /Users/t.latush/Desktop/BaitedBrainteasers

echo "✅ Permissions fixed!"
echo "Now try running: cd ios && pod install"


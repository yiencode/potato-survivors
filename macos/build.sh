#!/bin/sh
set -e
cd "$(dirname "$0")"
APP="土豆幸存者.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
cp ../dist/game.html "$APP/Contents/Resources/game.html"
cp Info.plist "$APP/Contents/Info.plist"
cp AppIcon.icns "$APP/Contents/Resources/AppIcon.icns"
swiftc -O App.swift -o "$APP/Contents/MacOS/PotatoSurvivors" -framework Cocoa -framework WebKit
codesign -s - --force --deep "$APP"
echo "built: $APP"

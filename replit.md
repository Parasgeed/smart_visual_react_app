# Smart Aid - Accessibility Application

## Overview
Smart Aid is an accessibility-focused React Native application built with Expo. The app provides accessibility features including text capture, read-aloud functionality, and configurable settings for smart glasses and gesture scanning.

## Recent Changes
- **Date**: September 19, 2025
- **Status**: Successfully converted to Expo React Native application
- **Conversion**: Migrated from React web app back to React Native using Expo
- **Features**: 
  - Welcome screen with branding
  - Home screen with accessibility features (Capture Text, Read Aloud, Settings)
  - Settings screen with toggles for smart glasses and gesture scanning

## Project Architecture
- **Framework**: React Native with Expo SDK 51.0.0
- **Navigation**: React Navigation 6 with Stack Navigator
- **Styling**: React Native StyleSheet with proper mobile-first design
- **Development Server**: Expo Metro bundler on port 5000
- **Platform Support**: iOS, Android, and Web (via React Native Web)

## User Preferences
- User requested conversion to Expo React Native for mobile app development
- Maintained original app functionality and visual design
- Configured for accessibility features as per original design
- Supports cross-platform development (iOS, Android, Web)

## Deployment Configuration
- **Development**: `expo start` with Metro bundler on port 5000
- **Web Preview**: Runs React Native Web for browser testing
- **Mobile Testing**: QR code scanning with Expo Go app
- **Production**: Uses EAS Build for app store deployment

## Key Files
- `App.js`: Main React Native application with navigation
- `app.json`: Expo configuration and app metadata
- `package.json`: Dependencies and Expo scripts
- `assets/`: App icons and splash screens

## Development Workflow
The application runs successfully in the Replit environment with:
1. Expo Metro bundler for fast refresh
2. React Navigation for screen transitions
3. Cross-platform support (Web preview in Replit, mobile via Expo Go)
4. React Native StyleSheet for consistent mobile styling
5. Proper gesture handling for navigation
# Smart Aid - Accessibility Application

## Overview
Smart Aid is an accessibility-focused React web application originally designed as a React Native app. It has been successfully converted to run on the web using modern React and React Router for navigation.

## Recent Changes
- **Date**: September 19, 2025
- **Status**: Successfully imported and configured for Replit environment
- **Conversion**: Migrated from React Native to React web app
- **Features**: 
  - Welcome screen with branding
  - Home screen with accessibility features (Capture Text, Read Aloud, Settings)
  - Settings screen with toggles for smart glasses and gesture scanning

## Project Architecture
- **Frontend Framework**: React 18.2.0 with React Router DOM for navigation
- **Build System**: Webpack 5 with Babel for JavaScript/JSX compilation
- **Styling**: CSS modules with responsive design
- **Development Server**: Webpack Dev Server on port 5000 (configured for Replit proxy)
- **Production Build**: Webpack production build served via http-server

## User Preferences
- User requested conversion from React Native to web-compatible format
- Maintained original app functionality and visual design
- Configured for accessibility features as per original design

## Deployment Configuration
- **Development**: `npm run dev` serves on 0.0.0.0:5000 with hot reload
- **Production**: Uses autoscale deployment with webpack build + http-server
- **Build Command**: `npm run build`
- **Start Command**: Serves static files from dist/ folder

## Key Files
- `src/App.js`: Main React application with routing
- `src/App.css`: Application styling 
- `webpack.config.js`: Build configuration with proxy support
- `package.json`: Dependencies and scripts
- `public/index.html`: HTML template

## Development Workflow
The application runs successfully in the Replit environment with:
1. Hot module replacement for development
2. Proper host configuration (0.0.0.0) for Replit proxy
3. React Router navigation between Welcome, Home, and Settings screens
4. Responsive CSS styling matching original design intent
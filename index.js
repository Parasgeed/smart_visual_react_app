import React from 'react';
import { createRoot } from 'react-dom/client';
import { AppRegistry } from 'react-native';
import App from './app';

// Register the app
AppRegistry.registerComponent('SmartAid', () => App);

// Get the root element
const container = document.getElementById('root');
const root = createRoot(container);

// Render the app
AppRegistry.runApplication('SmartAid', {
  rootTag: container,
});
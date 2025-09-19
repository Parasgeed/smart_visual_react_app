import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

function WelcomeScreen() {
  const navigate = useNavigate();
  
  return (
    <div className="container-green">
      <h1 className="logo">Smart Aid</h1>
      <p className="subtitle">Welcome! Let's get started with experience.</p>
      <button className="button-white" onClick={() => navigate('/home')}>
        <span className="button-text-green">Get Started</span>
      </button>
    </div>
  );
}

function HomeScreen() {
  const navigate = useNavigate();
  
  return (
    <div className="container">
      <h1 className="title">Home</h1>

      <button className="button">
        <span className="button-text">📷 Capture Text</span>
      </button>

      <button className="button">
        <span className="button-text">🔊 Read Aloud</span>
      </button>

      <button className="button" onClick={() => navigate('/settings')}>
        <span className="button-text">⚙️ Settings</span>
      </button>

      <div className="mic">🎤</div>
    </div>
  );
}

function SettingsScreen() {
  const [smartGlasses, setSmartGlasses] = React.useState(true);
  const [gestureScan, setGestureScan] = React.useState(false);

  return (
    <div className="container">
      <h1 className="title">Settings</h1>

      <div className="setting-row">
        <span>🗣️ OCR language</span>
      </div>

      <div className="setting-row">
        <span>🔤 TTS language</span>
      </div>

      <div className="setting-row">
        <span>🕶️ Smart glasses</span>
        <input 
          type="checkbox" 
          checked={smartGlasses} 
          onChange={(e) => setSmartGlasses(e.target.checked)}
          className="switch"
        />
      </div>

      <div className="setting-row">
        <span>🙌 Scanning with gestures</span>
        <input 
          type="checkbox" 
          checked={gestureScan} 
          onChange={(e) => setGestureScan(e.target.checked)}
          className="switch"
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
      </Routes>
    </Router>
  );
}
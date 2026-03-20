import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Component Imports
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OfflineModule from './pages/OfflineModule';
import AIGuide from './pages/AIGuide';
import QRScanner from './pages/QRScanner';
import Login from './pages/Login';
import Register from './pages/Register';
import VirtualTour from './pages/VirtualTour';
import ExploreMap from './pages/ExploreMap';
import Places from './pages/Places'; // <-- 1. Newly added Places Component

// A wrapper component to conditionally hide the Navbar on Login/Register pages
function AppContent() {
  const location = useLocation();
  // Hide navbar if the path is exactly '/' (Login) or '/register'
  const hideNavbar = location.pathname === '/' || location.pathname === '/register';

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {!hideNavbar && <Navbar />}
      
      <Routes>
        {/* Authentication Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Main Application Routes */}
        <Route path="/home" element={<Home />} />
        
        {/* 2. The new route to display your custom card grid */}
        <Route path="/places" element={<Places />} /> 
        
        <Route path="/sites" element={<ExploreMap />} /> 
        <Route path="/ai-guide" element={<AIGuide />} />
        <Route path="/360-tour" element={<VirtualTour />} />
        <Route path="/qr-scanner" element={<QRScanner />} />
        <Route path="/offline" element={<OfflineModule />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
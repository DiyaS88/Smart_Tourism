import React, { useState, useEffect } from 'react';
import { Sun, X } from 'lucide-react';

export default function ClimatePopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Simulate checking the season when the component loads
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1500); // Popup appears after 1.5 seconds
    
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', 
      alignItems: 'center', zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white', padding: '2rem', borderRadius: '10px', 
        maxWidth: '400px', textAlign: 'center', position: 'relative'
      }}>
        <button 
          onClick={() => setIsVisible(false)} 
          style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>
        <Sun size={48} color="#f59e0b" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ marginBottom: '1rem' }}>Summer Travel Suggestions</h2>
        <p style={{ marginBottom: '1.5rem', color: '#4b5563' }}>Escape the heat! Here are the best places to visit right now based on the current climate.</p>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <li style={{ padding: '10px', backgroundColor: '#f3f4f6', borderRadius: '5px' }}>🏔️ Ladakh - Natural Landscapes</li>
          <li style={{ padding: '10px', backgroundColor: '#f3f4f6', borderRadius: '5px' }}>🌲 Shimla - Heritage & Nature</li>
          <li style={{ padding: '10px', backgroundColor: '#f3f4f6', borderRadius: '5px' }}>🛕 Kedarnath - Religious Temp (Open)</li>
        </ul>
      </div>
    </div>
  );
}
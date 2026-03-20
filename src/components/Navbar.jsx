import React from 'react';
import { Link } from 'react-router-dom';
import { Map, QrCode, DownloadCloud, MessageSquare, Globe, Building2 } from 'lucide-react';

export default function Navbar() {
  return (
    <nav style={{ padding: '1rem', backgroundColor: '#1e3a8a', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
        <Link to="/home" style={{ color: 'white', textDecoration: 'none' }}>BharatHeritage</Link>
      </div>
      
      {/* Updated Order to Match Your Drawing */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
        
        {/* New "Places" Link added at the front */}
        <Link to="/places" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Building2 size={18} /> Places
        </Link>

        <Link to="/sites" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Map size={18} /> Explore
        </Link>
        
        <Link to="/ai-guide" style={{ color: '#fef08a', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
          <MessageSquare size={18} /> AI Guide
        </Link>
        
        <Link to="/360-tour" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Globe size={18} /> 360° Tour
        </Link>

        <Link to="/qr-scanner" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <QrCode size={18} /> Smart QR
        </Link>
        
        <Link to="/offline" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <DownloadCloud size={18} /> Offline
        </Link>

      </div>
    </nav>
  );
}
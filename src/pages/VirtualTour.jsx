import React, { useState } from 'react';
import { MapPin, ZoomIn, Footprints, Info } from 'lucide-react';

export default function VirtualTour() {
  // We set up a few locations to test the 360 viewer layout
  const locations = [
    {
      id: 1,
      name: "Taj Mahal",
      category: "Forts/Monuments",
      // Embed URL for a 360 view
      embedUrl: "https://www.google.com/maps/embed?pb=!4v1698765432100!6m8!1m7!1sCAoSLEFGMVFpcE1wVkZxbXNXZ2N2b0x2WlJwV1pQR0J5S1V1MWZxb1p2b0x2WlJw!2m2!1d27.1751448!2d78.0421422!3f120!4f10!5f0.7820865974627469"
    },
    {
      id: 2,
      name: "Rani Ki Vav",
      category: "Forts/Monuments",
      embedUrl: "https://www.google.com/maps/embed?pb=!4v1698765432101!6m8!1m7!1sCAoSLEFGMVFpcE5aM1N4Y2JvTFZaUnBXWlBHQnlLVXUxZnFvWnZvTFZaUnBXWlBH!2m2!1d23.8588889!2d72.1016667!3f45!4f0!5f0.7820865974627469" // Note: This is a placeholder URL structure, you will update with actual share embed links
    },
    {
      id: 3,
      name: "Hampi (Virupaksha Temple)",
      category: "Religious",
      embedUrl: "https://www.google.com/maps/embed?pb=!4v1698765432102!6m8!1m7!1sCAoSLEFGMVFpcE1wVkZxbXNXZ2N2b0x2WlJwV1pQR0J5S1V1MWZxb1p2b0x2WlJw!2m2!1d15.3350!2d76.4600!3f90!4f0!5f0.7820865974627469"
    }
  ];

  const [activeLocation, setActiveLocation] = useState(locations[0]);

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#1e3a8a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <Footprints size={32} /> 360° Virtual Heritage Tour
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Experience architecture and walk through heritage sites virtually.</p>
      </div>

      <div style={{ display: 'flex', gap: '20px', flexDirection: 'column', md: { flexDirection: 'row' } }}>
        
        {/* Left Side: Navigation Sidebar */}
        <div style={{ flex: '1', backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '0.5rem' }}>Select Destination</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {locations.map((loc) => (
              <button 
                key={loc.id}
                onClick={() => setActiveLocation(loc)}
                style={{ 
                  padding: '12px', textAlign: 'left', border: 'none', borderRadius: '8px', cursor: 'pointer',
                  backgroundColor: activeLocation.id === loc.id ? '#1e3a8a' : '#f8fafc',
                  color: activeLocation.id === loc.id ? 'white' : '#1e293b',
                  fontWeight: activeLocation.id === loc.id ? 'bold' : 'normal',
                  display: 'flex', alignItems: 'center', gap: '10px', transition: 'all 0.2s'
                }}
              >
                <MapPin size={18} /> 
                <div>
                  <div style={{ fontSize: '1rem' }}>{loc.name}</div>
                  <div style={{ fontSize: '0.8rem', color: activeLocation.id === loc.id ? '#cbd5e1' : '#64748b' }}>{loc.category}</div>
                </div>
              </button>
            ))}
          </div>

          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '8px' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#1e40af', margin: '0 0 10px 0' }}>
              <Info size={18} /> Tour Controls
            </h4>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#475569', fontSize: '0.9rem', lineHeight: '1.6' }}>
              <li>Click and drag to look around 360°.</li>
              <li>Use the scroll wheel to <ZoomIn size={14} style={{display:'inline'}}/> zoom in on architecture.</li>
              <li>Click the arrows on the ground to virtually walk.</li>
            </ul>
          </div>
        </div>

        {/* Right Side: The 360 Viewer Area */}
        <div style={{ flex: '3', backgroundColor: 'black', borderRadius: '12px', overflow: 'hidden', minHeight: '500px', border: '2px solid #e2e8f0', position: 'relative' }}>
          <iframe 
            src={activeLocation.embedUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0, minHeight: '600px' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title={`360 Virtual Tour of ${activeLocation.name}`}
          ></iframe>
        </div>

      </div>
    </div>
  );
}
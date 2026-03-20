import React, { useState, useEffect } from 'react';
import { MapPin, Image as ImageIcon } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react'; // <-- The new QR generator
import { useNavigate } from 'react-router-dom';

export default function Places() {
  const [places, setPlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/sites')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        setPlaces(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setError("Make sure your Node.js backend (server.js) is running!");
        setIsLoading(false);
      });
  }, []);

  // When a user clicks the QR code, jump to the scanner page and pass the ID in the URL
  const handleQRClick = (id) => {
    navigate(`/qr-scanner?siteId=${id}`);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#1e3a8a' }}>Heritage Places of India</h1>
        <p style={{ color: '#64748b' }}>Explore all historical, religious, and natural sites from our database.</p>
      </div>

      {isLoading && <div style={{ textAlign: 'center', padding: '3rem' }}>Loading places...</div>}
      {error && <div style={{ textAlign: 'center', padding: '3rem', color: 'red' }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {places.map((place) => (
          <div key={place.id} style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
            
            <div style={{ height: '180px', backgroundColor: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #e2e8f0' }}>
              <ImageIcon size={48} color="#94a3b8" />
              <span style={{ marginLeft: '10px', color: '#64748b' }}>Image of {place.site_name}</span>
            </div>

            <div style={{ padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1, paddingRight: '10px' }}>
                <h3 style={{ margin: '0 0 5px 0', color: '#1e3a8a', fontSize: '1.2rem' }}>{place.site_name}</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} /> {place.city_or_district}, {place.state}
                </p>
              </div>

              {/* REAL, DYNAMIC QR CODE */}
              <div 
                onClick={() => handleQRClick(place.id)}
                style={{ padding: '8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'transform 0.2s' }}
                title="Click to Simulate Scanning this QR Code"
              >
                {/* The QR code literally contains a URL pointing back to your app with the ID */}
                <QRCodeCanvas value={`http://localhost:5173/qr-scanner?siteId=${place.id}`} size={48} />
                <span style={{ fontSize: '0.7rem', fontWeight: 'bold', marginTop: '4px', color: '#2563eb' }}>Scan Me</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
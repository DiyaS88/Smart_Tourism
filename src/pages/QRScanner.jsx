import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Clock, Headphones, Image as ImageIcon, Navigation, Info, Ticket } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export default function QRScanner() {
  const [searchParams] = useSearchParams();
  const [scanState, setScanState] = useState('idle'); // 'idle', 'scanning', 'success', 'error'
  const [siteData, setSiteData] = useState(null);

  // If the user arrived here by clicking a QR code on the Places page, auto-scan it!
  useEffect(() => {
    const siteIdFromUrl = searchParams.get('siteId');
    if (siteIdFromUrl) {
      fetchRealDataFromDatabase(siteIdFromUrl);
    }
  }, [searchParams]);

  const fetchRealDataFromDatabase = (id) => {
    setScanState('scanning');
    
    // Call the new backend route we just created
    fetch(`http://localhost:5000/api/sites/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Site not found");
        return res.json();
      })
      .then(data => {
        setTimeout(() => { // Small timeout to make it feel like it's scanning
          setSiteData(data);
          setScanState('success');
        }, 800);
      })
      .catch(err => {
        console.error(err);
        setScanState('error');
      });
  };

  const resetScanner = () => {
    setScanState('idle');
    setSiteData(null);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      
      {/* SCANNER VIEW */}
      {scanState !== 'success' && (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', border: '2px dashed #cbd5e1', borderRadius: '12px', backgroundColor: 'white' }}>
          <Camera size={64} color={scanState === 'scanning' ? '#2563eb' : '#94a3b8'} style={{ marginBottom: '1rem' }} />
          <h2 style={{ color: '#1e3a8a' }}>{scanState === 'scanning' ? 'Scanning QR Code...' : 'Scan Heritage QR'}</h2>
          
          {scanState === 'error' ? (
            <p style={{ color: 'red', marginBottom: '2rem' }}>Error: Could not find that monument in the database.</p>
          ) : (
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Go to the "Places" tab and click a QR code to simulate scanning it.</p>
          )}
        </div>
      )}

      {/* RESULTS VIEW (Pulled from MySQL Database) */}
      {scanState === 'success' && siteData && (
        <div style={{ animation: 'fadeIn 0.5s', backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
          
          <div style={{ height: '200px', backgroundColor: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <ImageIcon size={48} color="#94a3b8" />
             <span style={{marginLeft: '10px', color: '#64748b'}}>Monument Image</span>
          </div>

          <div style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <h1 style={{ color: '#1e3a8a', margin: '0 0 0.5rem 0' }}>{siteData.site_name}</h1>
                <p style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#64748b', margin: 0, fontWeight: 'bold' }}>
                  <MapPin size={18} /> {siteData.city_or_district}, {siteData.state}
                </p>
              </div>
              <button onClick={resetScanner} style={{ padding: '8px 16px', border: '1px solid #cbd5e1', borderRadius: '6px', background: 'white', cursor: 'pointer' }}>
                Scan Another
              </button>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <button style={{ flex: 1, minWidth: '120px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#fef3c7', color: '#b45309', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
                <Headphones size={18} /> Audio Guide
              </button>
              {siteData.virtual_tour_url && (
                <button style={{ flex: 1, minWidth: '120px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#e0e7ff', color: '#4338ca', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
                  <ImageIcon size={18} /> 360° Tour
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              <div>
                <h3 style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Historical Significance</h3>
                <p style={{ color: '#475569', lineHeight: '1.6', marginBottom: '1.5rem' }}>{siteData.history}</p>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ margin: '0 0 10px 0' }}>Visit Details</h3>
                <p style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 0, color: '#475569' }}>
                  <Clock size={18} color="#2563eb" /> <strong>Timings:</strong> {siteData.timings}
                </p>
                <p style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 0, color: '#475569' }}>
                  <Navigation size={18} color="#2563eb" /> <strong>Best Season:</strong> {siteData.best_season}
                </p>
                <p style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 0, color: '#475569' }}>
                  <Ticket size={18} color="#2563eb" /> <strong>Tickets:</strong> {siteData.ticket_info}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
import React from 'react';
import ClimatePopup from '../components/ClimatePopup';
import { useTranslation } from 'react-i18next'; // <-- Import hook

export default function Home() {
  const { t } = useTranslation(); // <-- Initialize hook

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <ClimatePopup />
      
      {/* Translated Headers */}
      <h1 style={{ fontSize: '2.5rem', color: '#1e3a8a', marginBottom: '1rem' }}>
        {t('welcome')} 
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#4b5563', maxWidth: '800px', margin: '0 auto 2rem' }}>
        {t('subtitle')}
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', padding: '20px' }}>
        <div style={{ border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: '8px' }}>
          <h3>Forts & Monuments</h3>
          <p>Explore Taj Mahal, Red Fort, and Hampi.</p>
        </div>
        <div style={{ border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: '8px' }}>
          <h3>Religious Sites</h3>
          <p>Visit Somnath Temple, Dwarkadhish, and more.</p>
        </div>
        <div style={{ border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: '8px' }}>
          <h3>Natural Places</h3>
          <p>Discover breathtaking valleys and landscapes.</p>
        </div>
      </div>
    </div>
  );
}
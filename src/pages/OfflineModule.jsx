import React, { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import jsPDF from 'jspdf'; // Import the PDF library

export default function OfflineModule() {
  const [downloadStatus, setDownloadStatus] = useState('idle');

  const generatePDF = () => {
    setDownloadStatus('downloading');
    
    // Create a new PDF document
    const doc = new jsPDF();
    
    // Add Content to PDF
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(30, 58, 138); // Blue color
    doc.text("Hampi Heritage Guide", 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text("Official Offline Tourism Document", 20, 28);
    
    // Draw a line
    doc.setLineWidth(0.5);
    doc.line(20, 32, 190, 32);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    
    // Content sections
    const lines = [
      "History:",
      "Hampi was the capital of the Vijayanagara Empire in the 14th century.",
      "It is a UNESCO World Heritage Site famous for its ruins and temples.",
      "",
      "Key Monuments:",
      "1. Virupaksha Temple",
      "2. Vittala Temple (Stone Chariot)",
      "3. Lotus Mahal",
      "",
      "Emergency Contacts:",
      "Tourist Police: 112",
      "Local Hospital: +91 98765 43210"
    ];

    let yPosition = 45;
    lines.forEach(line => {
      // Make headers bold in the PDF
      if (line.includes(":") && line.split(":")[1] === "") {
        doc.setFont("helvetica", "bold");
      } else {
        doc.setFont("helvetica", "normal");
      }
      doc.text(line, 20, yPosition);
      yPosition += 8;
    });

    // Save the PDF and trigger download
    setTimeout(() => {
      doc.save("Hampi_Offline_Guide.pdf");
      setDownloadStatus('completed');
      
      // Reset button after 3 seconds
      setTimeout(() => setDownloadStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#1e3a8a' }}>Offline PDF Guides</h1>
      <p style={{ marginBottom: '2rem' }}>Download official PDF guides to access maps, history, and emergency contacts without internet.</p>

      <div style={{ border: '1px solid #e5e7eb', padding: '2rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ backgroundColor: '#fee2e2', padding: '15px', borderRadius: '8px' }}>
            <FileText size={32} color="#ef4444" />
          </div>
          <div>
            <h2 style={{ margin: '0 0 5px 0' }}>Hampi Heritage Guide</h2>
            <p style={{ color: '#6b7280', margin: 0 }}>Includes: History, Monuments, Emergency Contacts.</p>
          </div>
        </div>
        
        <button 
          onClick={generatePDF}
          disabled={downloadStatus === 'downloading'}
          style={{ 
            padding: '12px 24px', 
            backgroundColor: downloadStatus === 'completed' ? '#10b981' : '#2563eb', 
            color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold'
          }}
        >
          {downloadStatus === 'idle' && <><Download size={18} /> Download PDF</>}
          {downloadStatus === 'downloading' && 'Generating...'}
          {downloadStatus === 'completed' && 'Downloaded!'}
        </button>
      </div>
    </div>
  );
}
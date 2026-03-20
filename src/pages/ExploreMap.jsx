import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';
import { MapPin, Navigation, Search } from 'lucide-react';

// --- Routing Component (Hooks into Leaflet) ---
const RoutingMachine = ({ start, end, mode }) => {
  const map = useMap();

  useEffect(() => {
    if (!start || !end) return;

    // Create the routing control
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(start.lat, start.lon),
        L.latLng(end.lat, end.lon)
      ],
      router: L.Routing.osrmv1({
        profile: mode // 'driving', 'walking', or 'cycling'
      }),
      lineOptions: {
        styles: [{ color: '#2563eb', weight: 5 }]
      },
      show: true, // Shows the turn-by-turn instruction panel
      addWaypoints: false,
      routeWhileDragging: false,
      fitSelectedRoutes: true,
      showAlternatives: false,
    }).addTo(map);

    // Cleanup function to remove old routes when searching a new one
    return () => map.removeControl(routingControl);
  }, [map, start, end, mode]);

  return null;
};

// --- Main Map Component ---
export default function ExploreMap() {
  const [startQuery, setStartQuery] = useState('');
  const [endQuery, setEndQuery] = useState('');
  const [startCoords, setStartCoords] = useState(null);
  const [endCoords, setEndCoords] = useState(null);
  const [travelMode, setTravelMode] = useState('driving');
  const [isLoading, setIsLoading] = useState(false);

  // Free OpenStreetMap Geocoding API to turn text into coordinates
  const geocode = async (query) => {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&countrycodes=in`);
    const data = await response.json();
    if (data && data.length > 0) {
      return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
    }
    return null;
  };

  const handleSearchRoute = async (e) => {
    e.preventDefault();
    if (!startQuery || !endQuery) return;
    
    setIsLoading(true);
    try {
      const startResult = await geocode(startQuery);
      const endResult = await geocode(endQuery);

      if (startResult && endResult) {
        setStartCoords(startResult);
        setEndCoords(endResult);
      } else {
        alert("Could not find one of the locations. Please try a different city or monument name.");
      }
    } catch (error) {
      console.error("Geocoding error:", error);
      alert("Error finding route.");
    }
    setIsLoading(false);
  };

  return (
    <div style={{ padding: '1rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ color: '#1e3a8a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <Navigation size={32} /> Smart Navigation & Routing
        </h1>
        <p style={{ color: '#64748b' }}>Get turn-by-turn directions to any heritage site in India.</p>
      </div>

      {/* Navigation Search Panel */}
      <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <form onSubmit={handleSearchRoute} style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'flex-end' }}>
          
          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: '#475569', marginBottom: '5px' }}>Starting Point</label>
            <input 
              type="text" 
              value={startQuery} 
              onChange={(e) => setStartQuery(e.target.value)} 
              placeholder="e.g., New Delhi"
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              required
            />
          </div>

          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: '#475569', marginBottom: '5px' }}>Destination</label>
            <input 
              type="text" 
              value={endQuery} 
              onChange={(e) => setEndQuery(e.target.value)} 
              placeholder="e.g., Taj Mahal, Agra"
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              required
            />
          </div>

          <div style={{ minWidth: '150px' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: '#475569', marginBottom: '5px' }}>Travel Mode</label>
            <select 
              value={travelMode} 
              onChange={(e) => setTravelMode(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white' }}
            >
              <option value="driving">🚗 Driving</option>
              <option value="cycling">🚲 Cycling</option>
              <option value="walking">🚶 Walking</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', height: '42px' }}
          >
            {isLoading ? 'Searching...' : <><Search size={18} /> Get Route</>}
          </button>
        </form>
      </div>

      {/* Map Container */}
      <div style={{ position: 'relative', height: '600px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '2px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <MapContainer 
          center={[22.5937, 78.9629]} // Centered on India
          zoom={5} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          
          {/* If we have both coordinates, trigger the routing machine */}
          {startCoords && endCoords && (
            <RoutingMachine start={startCoords} end={endCoords} mode={travelMode} />
          )}

        </MapContainer>
      </div>
    </div>
  );
}
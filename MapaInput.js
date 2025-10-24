import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapaInput() {
  const [latitude, setLatitude] = useState(-23.592031);
  const [longitude, setLongitude] = useState(-46.857944);
  const [marker, setMarker] = useState([-23.592031, -46.857944]);

  const handleNavigate = () => {
    setMarker([parseFloat(latitude), parseFloat(longitude)]);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Digite as coordenadas:</h3>
      <input
        type="number"
        step="0.000001"
        value={latitude}
        onChange={(e) => setLatitude(e.target.value)}
        placeholder="Latitude"
      />
      <input
        type="number"
        step="0.000001"
        value={longitude}
        onChange={(e) => setLongitude(e.target.value)}
        placeholder="Longitude"
        style={{ marginLeft: '10px' }}
      />
      <button onClick={handleNavigate} style={{ marginLeft: '10px' }}>
        Navegar
      </button>

      <div style={{ height: '80vh', width: '100%', marginTop: '20px' }}>
        <MapContainer center={marker} zoom={14} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />
          <Marker position={marker}>
            <Popup>
              Latitude: {marker[0]} <br />
              Longitude: {marker[1]}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

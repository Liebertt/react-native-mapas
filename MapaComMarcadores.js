import React from 'react';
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

const markers = [
  { title: 'Marcador 1', description: 'Centro de São Paulo', coords: [-23.5505, -46.6333] },
  { title: 'Marcador 2', description: 'Av. Paulista', coords: [-23.5614, -46.6559] },
  { title: 'Marcador 3', description: 'Ibirapuera', coords: [-23.5874, -46.6576] },
];

export default function MapaComMarcadores() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <MapContainer
        center={[-23.5505, -46.6333]}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {markers.map((m, index) => (
          <Marker key={index} position={m.coords}>
            <Popup>
              <strong>{m.title}</strong><br />
              {m.description}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Corrige ícones do Leaflet no build do React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapaFatecCotia() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <MapContainer
        center={[-23.59857012436936, -46.92545375681035]}
        zoom={25}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={[-23.59857012436936, -46.92545375681035]}> 
          <Popup>
            Fatec de Cotia <br /> Faculdade de Tecnologia.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

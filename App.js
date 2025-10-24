import React, { useState } from 'react';
import MapaFatecCotia from './MapaFatecCotia';
import MapaComMarcadores from './MapaComMarcadores';
import MapaInput from './MapaInput';

export default function App() {
  const [tela, setTela] = useState('fatec');

  return (
    <div style={{ textAlign: 'center', padding: '10px' }}>
      <h2>Mapas Digitais - Leaflet</h2>
      <button onClick={() => setTela('fatec')}>Mapa Fatec Cotia</button>
      <button onClick={() => setTela('marcadores')} style={{ marginLeft: 10 }}>Múltiplos Marcadores</button>
      <button onClick={() => setTela('input')} style={{ marginLeft: 10 }}>Navegar por Coordenadas</button>

      <div style={{ marginTop: '10px' }}>
        {tela === 'fatec' && <MapaFatecCotia />}
        {tela === 'marcadores' && <MapaComMarcadores />}
        {tela === 'input' && <MapaInput />}
      </div>
    </div>
  );
}

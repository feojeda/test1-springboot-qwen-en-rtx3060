import React, { useState } from 'react';
import { hello } from './services/api';
import ClienteForm from './components/ClienteForm';
import './App.css';

function App() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleClick = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await hello();
      setResult(data);
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>Spring Boot API</h1>
        <button className="button" onClick={handleClick} disabled={loading}>
          {loading ? 'Cargando...' : 'Obtener Respuesta'}
        </button>
        
        {error && <p className="error">{error}</p>}
        
        {result && <p className="response">{result}</p>}
      </div>

      <div className="card">
        <h1>Crear Cliente</h1>
        <ClienteForm />
      </div>
    </div>
  );
}

export default App;

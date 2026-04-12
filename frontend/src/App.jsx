import React, { useState } from 'react';
import { hello } from './services/api';
import ClienteForm from './components/ClienteForm';
import ClientesList from './components/ClientesList';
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
    <div className="container-fluid py-4 bg-gradient-custom">
      <div className="row justify-content-center g-4">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0">
            <div className="card-body text-center py-5">
              <h1 className="mb-4">Spring Boot API</h1>
              <button className="btn btn-primary btn-lg w-100" onClick={handleClick} disabled={loading}>
                {loading ? 'Cargando...' : 'Obtener Respuesta'}
              </button>
              <br />
              {error && <div className="alert alert-danger">{error}</div>}
              {result && <p className="lead text-success">{result}</p>}
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-lg border-0">
            <div className="card-body text-center py-5">
              <h1 className="mb-4">Crear Cliente</h1>
              <ClienteForm />
            </div>
          </div>
        </div>

        <div className="col-lg-12">
          <div className="card shadow-lg border-0">
            <div className="card-body">
              <h1 className="mb-4">Listado de Clientes</h1>
              <ClientesList />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

import React, { useState } from 'react';

function ClienteForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    direccion: '',
    edad: ''
  });

  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');
  const [createdCliente, setCreatedCliente] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'edad' ? value : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('http://localhost:8080/api/clientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          direccion: formData.direccion,
          edad: parseInt(formData.edad, 10)
        })
      });

      if (response.ok) {
        const data = await response.json();
        setStatus('success');
        setMessage('✅ Cliente creado exitosamente');
        setCreatedCliente(data);
        setFormData({ nombre: '', direccion: '', edad: '' });
      } else {
        throw new Error('Error al crear cliente');
      }
    } catch (error) {
      setStatus('error');
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setStatus('idle');
    }
  };

  return (
    <div className="cliente-form-container">
      <h1>Crear Cliente</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre *</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ingrese el nombre"
            required
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="direccion">Dirección *</label>
          <input
            type="text"
            id="direccion"
            name="direccion"
            value={formData.direccion}
            onChange={handleChange}
            placeholder="Ingrese la dirección"
            required
            maxLength={200}
          />
        </div>

        <div className="form-group">
          <label htmlFor="edad">Edad *</label>
          <input
            type="number"
            id="edad"
            name="edad"
            value={formData.edad}
            onChange={handleChange}
            placeholder="Ingrese la edad"
            min="0"
            max="150"
            required
          />
        </div>

        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? (
            <span className="loading-spinner"></span>
          ) : (
            'Crear Cliente'
          )}
        </button>
      </form>

      {status === 'success' && (
        <div className="success-message">
          <p>{message}</p>
          {createdCliente && (
            <div className="cliente-info">
              <h3>Cliente Creado:</h3>
              <p><strong>ID:</strong> {createdCliente.id}</p>
              <p><strong>Nombre:</strong> {createdCliente.nombre}</p>
              <p><strong>Dirección:</strong> {createdCliente.direccion}</p>
              <p><strong>Edad:</strong> {createdCliente.edad}</p>
              <p><strong>Fecha:</strong> {createdCliente.fechaCreacion}</p>
            </div>
          )}
        </div>
      )}

      {status === 'error' && (
        <div className="error-message">
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}

export default ClienteForm;

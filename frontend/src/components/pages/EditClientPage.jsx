import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_CONFIG } from '../../config/api';

function EditClientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [cliente, setCliente] = useState({
    nombre: '',
    direccion: '',
    edad: ''
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (id) {
      fetchCliente();
    }
  }, [id]);

  const fetchCliente = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.clientes.getById(id)}`);
      if (response.ok) {
        const data = await response.json();
        setCliente({
          nombre: data.nombre,
          direccion: data.direccion,
          edad: data.edad || ''
        });
        setError('');
      } else {
        throw new Error('Cliente no encontrado');
      }
    } catch (err) {
      setError('Ocurrió un error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCliente(prev => ({
      ...prev,
      [name]: name === 'edad' ? value : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.clientes.update(id)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nombre: cliente.nombre,
          direccion: cliente.direccion,
          edad: parseInt(cliente.edad, 10)
        })
      });

      if (response.ok) {
        setSuccess('Cliente actualizado exitosamente');
        setTimeout(() => {
          navigate('/clientes/list');
        }, 1500);
      } else {
        throw new Error('Error al actualizar cliente');
      }
    } catch (err) {
      setError('Ocurrió un error al actualizar los datos');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/clientes/list');
  };

  if (!id) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>🚫 Error</h1>
          <p>ID de cliente no válido</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>⏳ Cargando...</h1>
        </div>
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Cargando cliente...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page edit-client-page">
      <div className="page-header">
        <h1>✏️ Editar Cliente</h1>
        <p className="page-subtitle">Modifica los datos del cliente</p>
      </div>
      
      <div className="edit-client-content">
        <div className="card">
          <div className="card-header">
            <h3>Datos del Cliente</h3>
          </div>
          <div className="card-body">
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nombre">Nombre *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={cliente.nombre}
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
                  value={cliente.direccion}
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
                  value={cliente.edad}
                  onChange={handleChange}
                  placeholder="Ingrese la edad"
                  min="0"
                  max="120"
                  required
                />
              </div>

              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Actualizando...' : 'Actualizar Cliente'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleCancel}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="help-section">
          <h3>ℹ️ Información</h3>
          <div className="help-content">
            <ul>
              <li>Los cambios se guardarán inmediatamente al hacer clic en "Actualizar Cliente"</li>
              <li>El campo <strong>Nombre</strong> puede tener hasta 100 caracteres</li>
              <li>El campo <strong>Dirección</strong> puede tener hasta 200 caracteres</li>
              <li>La <strong>Edad</strong> debe estar entre 0 y 120 años</li>
              <li>Para cancelar, haz clic en el botón "Cancelar"</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditClientPage;

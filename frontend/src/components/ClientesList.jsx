import React, { useState, useEffect } from 'react';
import { API_CONFIG } from '../config/api';

function ClientesList() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.clientes.list}`);
      if (response.ok) {
        const data = await response.json();
        setClientes(data);
        setError('');
      } else {
        throw new Error('Error al cargar clientes');
      }
    } catch (err) {
      setError('Ocurrió un error al cargar los clientes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.clientes.delete(id)}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setClientes(clientes.filter(c => c.id !== id));
        if (deleteId === id) {
          setDeleteId(null);
        }
      } else {
        throw new Error('Error al eliminar cliente');
      }
    } catch (err) {
      setError('Ocurrió un error al eliminar el cliente');
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  const handleEdit = (cliente) => {
    navigate(`/clientes/edit/${cliente.id}`);
  };

  const filteredClientes = clientes.filter(cliente => 
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.direccion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="clientes-list-container">
      <h1>Listado de Clientes</h1>
      
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Buscar por nombre o dirección..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Cargando clientes...</p>
        </div>
      ) : clientes.length === 0 ? (
        <div className="empty-state">
          <p>No hay clientes registrados</p>
        </div>
      ) : (
        <div className="clientes-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Dirección</th>
                <th>Edad</th>
                <th>Fecha Creación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredClientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.direccion}</td>
                  <td>{cliente.edad}</td>
                  <td>{cliente.fechaCreacion}</td>
                  <td className="actions-cell">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(cliente)}
                    >
                      ✏️
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => confirmDelete(cliente.id)}
                    >
                      {deleteId === cliente.id ? '❌' : '🗑️'}
                    </button>
                    {deleteId === cliente.id && (
                      <button
                        className="cancel-btn"
                        onClick={cancelDelete}
                      >
                        ⚠️
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-info">
            Mostrando {filteredClientes.length} de {clientes.length} clientes
          </div>
        </div>
      )}
    </div>
  );
}

export default ClientesList;

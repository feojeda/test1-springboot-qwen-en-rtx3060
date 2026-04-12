import React, { useState, useEffect } from 'react';

function ClientesList() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/clientes');
      if (response.ok) {
        const data = await response.json();
        setClientes(data);
        setError('');
      } else {
        throw new Error('Error al cargar clientes');
      }
    } catch (err) {
      setError(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este cliente?')) return;
    
    try {
      const response = await fetch(`http://localhost:8080/api/clientes/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setClientes(clientes.filter(c => c.id !== id));
      } else {
        throw new Error('Error al eliminar cliente');
      }
    } catch (err) {
      setError(`❌ Error al eliminar: ${err.message}`);
    }
  };

  const filteredClientes = clientes.filter(cliente => 
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.direccion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-lg-12">
          <div className="card shadow-lg">
            <div className="card-body">
              <h1 className="text-center mb-4">
                <span className="badge bg-primary bg-gradient rounded-pill p-2 me-2">
                  📋
                </span>
                Listado de Clientes
              </h1>

              {error && (
                <div className="alert alert-danger d-flex align-items-center" role="alert">
                  <i className="bi bi-exclamation-circle-fill me-2"></i>
                  {error}
                </div>
              )}

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                  </div>
                  <p className="mt-3 text-muted">Cargando clientes...</p>
                </div>
              ) : clientes.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-people fs-1 text-muted mb-3"></i>
                  <p className="text-muted">No hay clientes registrados</p>
                  <button className="btn btn-primary" onClick={fetchClientes}>
                    Refrescar
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="🔍 Buscar por nombre o dirección..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <div className="table-responsive">
                    <table className="table table-hover table-striped align-middle">
                      <thead className="table-dark">
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">Nombre</th>
                          <th scope="col">Dirección</th>
                          <th scope="col">Edad</th>
                          <th scope="col">Fecha Creación</th>
                          <th scope="col">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredClientes.map((cliente) => (
                          <tr key={cliente.id}>
                            <td className="fw-bold">{cliente.id}</td>
                            <td>{cliente.nombre}</td>
                            <td>{cliente.direccion}</td>
                            <td>{cliente.edad}</td>
                            <td className="text-muted">{new Date(cliente.fechaCreacion).toLocaleDateString()}</td>
                            <td>
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDelete(cliente.id)}
                                title="Eliminar cliente"
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="alert alert-info mt-3" role="alert">
                    Mostrando <strong>{filteredClientes.length}</strong> de{' '}
                    <strong>{clientes.length}</strong> clientes
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientesList;

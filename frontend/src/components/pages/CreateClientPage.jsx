import React from 'react';
import ClienteForm from '../ClienteForm';

function CreateClientPage() {
  return (
    <div className="page create-client-page">
      <div className="page-header">
        <h1>📝 Nuevo Cliente</h1>
        <p className="page-subtitle">Crea un nuevo cliente en el sistema</p>
      </div>
      
      <div className="create-client-content">
        <div className="card">
          <div className="card-header">
            <h3>Datos del Cliente</h3>
          </div>
          <div className="card-body">
            <ClienteForm />
          </div>
        </div>
        
        <div className="help-section">
          <h3>ℹ️ Información</h3>
          <div className="help-content">
            <ul>
              <li><strong>Nombre:</strong> Nombre completo del cliente (máx. 100 caracteres)</li>
              <li><strong>Dirección:</strong> Dirección completa del cliente (máx. 200 caracteres)</li>
              <li><strong>Edad:</strong> Edad entre 0 y 120 años</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateClientPage;

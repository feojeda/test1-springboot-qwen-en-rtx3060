import React from 'react';
import ClientesList from '../ClientesList';

function ListClientsPage() {
  return (
    <div className="page list-clients-page">
      <div className="page-header">
        <h1>📋 Listado de Clientes</h1>
        <p className="page-subtitle">Consulta y gestiona todos los clientes</p>
      </div>
      
      <div className="list-clients-content">
        <div className="list-clients-card">
          <div className="card-header">
            <h3>📊 Clientes Registrados</h3>
          </div>
          <div className="card-body">
            <ClientesList />
          </div>
        </div>
        
        <div className="info-section">
          <h3>ℹ️ Cómo usar esta página</h3>
          <div className="info-content">
            <ul>
              <li>Usa la barra de búsqueda para filtrar por nombre o dirección</li>
              <li>Haz clic en el botón <strong>🗑️</strong> para eliminar un cliente</li>
              <li>Las fechas se muestran en formato local del navegador</li>
              <li>El contador muestra el total de clientes registrados</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListClientsPage;

import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="page home-page">
      <div className="page-header">
        <h1>🏠 Bienvenido a Test1</h1>
        <p className="page-subtitle">Aplicación Spring Boot + React</p>
      </div>
      
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">📦</div>
          <h3>Backend Spring Boot</h3>
          <p>API RESTful con H2 Database</p>
          <Link to="/api-docs" className="btn btn-primary">Ver API Docs</Link>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Crear Cliente</h3>
          <p>Formulario para registrar nuevos clientes</p>
          <Link to="/clientes/create" className="btn btn-primary">Crear Cliente</Link>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">📋</div>
          <h3>Listado de Clientes</h3>
          <p>Consulta todos los clientes registrados</p>
          <Link to="/clientes/list" className="btn btn-primary">Ver Clientes</Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;

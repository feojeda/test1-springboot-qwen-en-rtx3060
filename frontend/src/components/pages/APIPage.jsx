import React from 'react';

function APIPage() {
  const endpoints = [
    {
      method: 'GET',
      path: '/',
      description: 'Obtiene "Hola mundo"',
      response: '"Hola mundo"'
    },
    {
      method: 'POST',
      path: '/api/clientes',
      description: 'Crea un nuevo cliente',
      request: `{ nombre: string, direccion: string, edad: number }`,
      response: `{ id, nombre, direccion, edad, fechaCreacion }`
    },
    {
      method: 'GET',
      path: '/api/clientes',
      description: 'Lista todos los clientes',
      response: `[{ id, nombre, direccion, edad, fechaCreacion }, ...]`
    },
    {
      method: 'GET',
      path: '/api/clientes/{id}',
      description: 'Obtiene un cliente por ID',
      response: `{ id, nombre, direccion, edad, fechaCreacion }`
    },
    {
      method: 'PUT',
      path: '/api/clientes/{id}',
      description: 'Actualiza un cliente',
      request: `{ nombre, direccion, edad }`,
      response: `{ id, nombre, direccion, edad, fechaCreacion }`
    },
    {
      method: 'DELETE',
      path: '/api/clientes/{id}',
      description: 'Elimina un cliente',
      response: `204 No Content`
    }
  ];

  return (
    <div className="page api-docs-page">
      <div className="page-header">
        <h1>📚 Documentación API</h1>
        <p className="page-subtitle">Documentación de la API REST</p>
      </div>
      
      <div className="api-info">
        <p>Esta API está documentada con <strong>OpenAPI/Swagger</strong>. Todos los endpoints están protegidos con CORS y validación de input.</p>
      </div>
      
      <div className="endpoints-list">
        <h2>📋 Endpoints</h2>
        
        {endpoints.map((endpoint, index) => (
          <div key={index} className="endpoint-card">
            <div className="endpoint-header">
              <span className={`method ${endpoint.method.toLowerCase()}`}>
                {endpoint.method}
              </span>
              <code>{endpoint.path}</code>
            </div>
            <div className="endpoint-body">
              <p><strong>Descripción:</strong> {endpoint.description}</p>
              
              {endpoint.request && (
                <div className="endpoint-request">
                  <strong>Request:</strong>
                  <pre>{endpoint.request}</pre>
                </div>
              )}
              
              <div className="endpoint-response">
                <strong>Response:</strong>
                <pre>{endpoint.response}</pre>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="api-features">
        <h2>✨ Características</h2>
        <div className="features-grid">
          <div className="api-feature">
            <span className="feature-icon">🔒</span>
            <h3>Seguridad</h3>
            <p>CORS configurado, headers de seguridad, validación de inputs</p>
          </div>
          <div className="api-feature">
            <span className="feature-icon">⚡</span>
            <h3>Rendimiento</h3>
            <p>H2 in-memory database, optimizado para desarrollo</p>
          </div>
          <div className="api-feature">
            <span className="feature-icon">🔍</span>
            <h3>Validación</h3>
            <p>Spring Validation en backend, frontend validation</p>
          </div>
          <div className="api-feature">
            <span className="feature-icon">📊</span>
            <h3>Documentación</h3>
            <p>API documentada con OpenAPI/Swagger</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default APIPage;

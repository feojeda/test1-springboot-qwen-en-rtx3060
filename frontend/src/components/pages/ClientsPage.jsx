import React from 'react';
import { Navigate } from 'react-router-dom';

function ClientsPage() {
  // Redirect to create page by default
  return <Navigate to="/clientes/create" replace />;
}

export default ClientsPage;

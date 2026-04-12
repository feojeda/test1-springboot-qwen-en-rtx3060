import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import HomePage from './components/pages/HomePage';
import ClientsPage from './components/pages/ClientsPage';
import CreateClientPage from './components/pages/CreateClientPage';
import ListClientsPage from './components/pages/ListClientsPage';
import EditClientPage from './components/pages/EditClientPage';
import APIPage from './components/pages/APIPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/clientes" element={<Navigate to="/clientes/create" replace />} />
            <Route path="/clientes/create" element={<CreateClientPage />} />
            <Route path="/clientes/list" element={<ListClientsPage />} />
            <Route path="/clientes/edit" element={<Navigate to="/clientes/list" replace />} />
            <Route path="/clientes/edit/:id" element={<EditClientPage />} />
            <Route path="/api-docs" element={<APIPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

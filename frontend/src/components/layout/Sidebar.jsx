import React from 'react';
import { NavLink, Navigate } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>🚀 Test1 App</h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-text">Inicio</span>
        </NavLink>
        
        <div className="nav-section">
          <div className="nav-header">
            <span className="nav-icon">👥</span>
            <span className="nav-text">Clientes</span>
          </div>
          
          <NavLink 
            to="/clientes/create" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
          >
            <span className="nav-icon">📝</span>
            <span className="nav-text">Crear Cliente</span>
          </NavLink>
          
          <NavLink 
            to="/clientes/list" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
          >
            <span className="nav-icon">📋</span>
            <span className="nav-text">Ver Clientes</span>
          </NavLink>
          
          <NavLink 
            to="/clientes/edit" 
            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
          >
            <span className="nav-icon">✏️</span>
            <span className="nav-text">Editar Cliente</span>
          </NavLink>
        </div>
        
        <NavLink 
          to="/api-docs" 
          className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
        >
          <span className="nav-icon">📚</span>
          <span className="nav-text">API Docs</span>
        </NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;

import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../images/logo este si-03.svg';  // Importa el logo SVG

function NavBar() {
  const navStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#002244',   /* color de fondo azul oscuro (ejemplo) */
    padding: '0.5rem 1rem'
  };
  const logoStyle = { height: '40px' };  // ajusta el tamaño del logo
  const menuStyle = { display: 'flex', listStyle: 'none', margin: 0, padding: 0 };
  const menuItemStyle = { marginLeft: '1rem' };
  const linkStyle = { color: '#fff', textDecoration: 'none', fontSize: '1rem' };

  return (
    <nav style={navStyle}>
      {/* Logo e nombre de la marca */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img src={logo} alt="Logo Veoptics" style={logoStyle} />
        <span style={{ color: '#fff', marginLeft: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
          Veoptics
        </span>
      </div>

      {/* Menú de navegación */}
      <ul style={menuStyle}>
        <li style={menuItemStyle}>
          <NavLink to="/agendar" style={linkStyle}>Agendar cita</NavLink>
        </li>
        <li style={menuItemStyle}>
          <NavLink to="/productos" style={linkStyle}>Productos</NavLink>
        </li>
        <li style={menuItemStyle}>
          <NavLink to="/ubicacion" style={linkStyle}>Ubicación</NavLink>
        </li>
        <li style={menuItemStyle}>
          <NavLink to="/chat" style={linkStyle}>Chat</NavLink>
        </li>
        <li style={menuItemStyle}>
          <NavLink to="/login" style={linkStyle}>Iniciar sesión</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;

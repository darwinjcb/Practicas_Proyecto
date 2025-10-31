import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  // Estados locales para controlar los campos del formulario y mensajes
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Credenciales demo predefinidas
  const demoAdmin = { email: 'admin@example.com', password: 'admin123' };
  const demoUser = { email: 'user@example.com', password: 'user123' };

  const handleLogin = (e) => {
    e.preventDefault(); // prevenir recarga de página por submit

    // Verificar contra credenciales demo
    if (email === demoAdmin.email && password === demoAdmin.password) {
      // Credenciales de Administrador válidas
      setErrorMsg('');
      navigate('/admin');  // redirige al Dashboard de Admin:contentReference[oaicite:3]{index=3}
    } else if (email === demoUser.email && password === demoUser.password) {
      // Credenciales de Usuario válidas
      setErrorMsg('');
      navigate('/user');  // redirige al Dashboard de Usuario
    } else {
      // Credenciales no coinciden con ninguna cuenta demo
      setErrorMsg('✖️ Credenciales inválidas. Por favor, intente de nuevo.');
    }
  };

  const formStyle = { maxWidth: '400px', margin: '2rem auto', padding: '2rem', border: '1px solid #ccc', borderRadius: '8px' };
  const inputStyle = { width: '100%', padding: '0.5rem', marginBottom: '1rem', fontSize: '1rem' };
  const buttonStyle = { width: '100%', padding: '0.75rem', fontSize: '1rem', backgroundColor: '#002244', color: '#fff', border: 'none', borderRadius: '4px' };
  const linkStyle = { display: 'block', textAlign: 'right', marginTop: '-0.5rem', marginBottom: '1rem', color: '#0066cc', textDecoration: 'none', fontSize: '0.9rem' };
  const errorStyle = { color: 'red', marginBottom: '1rem' };

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Iniciar Sesión</h2>
      <p style={{ textAlign: 'center', fontStyle: 'italic' }}>Acceso Usuario/Administrador (demo)</p>

      <form onSubmit={handleLogin} style={formStyle}>
        {/* Campo de Correo electrónico */}
        <label>
          Correo electrónico:
          <input 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
            style={inputStyle} 
            placeholder="email@ejemplo.com" />
        </label>

        {/* Campo de Contraseña */}
        <label>
          Contraseña:
          <input 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            style={inputStyle} 
            placeholder="Tu contraseña" />
        </label>

        {/* Enlace "Olvidaste tu contraseña?" */}
        <a href="#" style={linkStyle}>¿Olvidaste tu contraseña?</a>

        {/* Mensaje de error si las credenciales fallan */}
        {errorMsg && <div style={errorStyle}>{errorMsg}</div>}

        {/* Botón de Iniciar Sesión */}
        <button type="submit" style={buttonStyle}>Ingresar</button>
      </form>
    </div>
  );
}

export default LoginPage;

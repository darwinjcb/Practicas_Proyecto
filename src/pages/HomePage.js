import React from 'react';

function HomePage() {
  const containerStyle = { textAlign: 'center', padding: '2rem' };
  const chartStyle = { fontSize: '3rem', fontFamily: 'monospace', letterSpacing: '0.2em', margin: '2rem 0' };
  const footerStyle = { marginTop: '2rem', fontSize: '0.9rem', color: '#555' };

  return (
    <div style={containerStyle}>
      <h1>Bienvenido a Veoptics</h1>
      <p>Su visión es nuestra prioridad. ¡Bienvenido a nuestra plataforma en línea!</p>

      {/* Simulación de gráfico optométrico (ejemplo visual) */}
      <div style={chartStyle}>
        DEFPOTEC
        <br/>
        <span style={{ fontSize: '2rem' }}>SZ</span>
      </div>

      <p>Agende su cita, explore nuestros productos o chatee con nosotros para más información.</p>

      {/* Pie de página */}
      <footer style={footerStyle}>
        ©{new Date().getFullYear()} Veoptics
      </footer>
    </div>
  );
}

export default HomePage;

import React from 'react';

function UserDashboard() {
  const sectionStyle = { padding: '2rem', textAlign: 'center' };

  return (
    <div style={sectionStyle}>
      <h2>Bienvenido a tu cuenta</h2>
      <p>Has iniciado sesión como usuario. Aquí podrás ver y actualizar tus datos, revisar tus compras, etc.</p>
    </div>
  );
}

export default UserDashboard;

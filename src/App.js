import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import AgendarCitaPage from './pages/AgendarCitaPage';
import ProductosPage from './pages/ProductosPage';
import UbicacionPage from './pages/UbicacionPage';
import ChatPage from './pages/ChatPage';

function App() {
  return (
    <BrowserRouter>
      {/* Barra de navegación común en todas las páginas */}
      <NavBar />

      {/* Definición de rutas */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/agendar" element={<AgendarCitaPage />} />
        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/ubicacion" element={<UbicacionPage />} />
        <Route path="/chat" element={<ChatPage />} />
        {/* Ruta comodín para cualquier URL no definida (opcional): */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

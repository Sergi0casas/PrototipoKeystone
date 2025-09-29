import React, { useState } from 'react';

// --- Definición de Estilos (CSS-in-JS) ---
// Definimos todos nuestros estilos como objetos de JavaScript.
// Las propiedades CSS como 'background-color' se escriben en camelCase: 'backgroundColor'.
const styles = {
  headerContainer: {
    width: '100%',
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
    padding: '1rem 2rem',
    boxSizing: 'border-box',
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#0056d2',
    textDecoration: 'none',
  },
  navigation: {
    display: 'flex',
    gap: '2rem', // Espacio entre los enlaces
  },
  navLink: {
    fontSize: '1rem',
    color: '#333',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  },
  navLinkHover: {
    color: '#0056d2', // Estilo para el hover del enlace
  },
  actionButtons: {
    display: 'flex',
    gap: '0.8rem',
  },
  btn: {
    padding: '0.6rem 1.2rem',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  },
  btnPrimary: {
    backgroundColor: '#0056d2',
    color: '#fff',
  },
  btnPrimaryHover: {
    backgroundColor: '#0041a8',
  },
  btnSecondary: {
    backgroundColor: '#fff',
    color: '#0056d2',
    border: '1px solid #0056d2',
  },
  btnSecondaryHover: {
    backgroundColor: '#f0f5ff',
  },
};

// --- Componente Header ---
const Header = () => {
  // Estados para controlar el hover de los botones
  const [isLoginHovered, setIsLoginHovered] = useState(false);
  const [isRegisterHovered, setIsRegisterHovered] = useState(false);

  return (
    <header style={styles.headerContainer}>
      <div style={styles.headerContent}>
        <a href="/" style={styles.logo}>Leernos</a>
        
        <nav style={styles.navigation}>
          {/* Para los enlaces, podemos manejar el hover con CSS-in-JS más fácil si usamos una librería,
              pero para este ejemplo, podríamos crear un componente Link personalizado o confiar en CSS global.
              Aquí lo dejamos simple ya que el hover es solo un cambio de color. */}
          <a href="/" style={styles.navLink}>Inicio</a>
          <a href="/mis-cursos" style={styles.navLink}>Mis Cursos</a>
          <a href="/profesores" style={styles.navLink}>Profesores</a>
        </nav>

        <div style={styles.actionButtons}>
          <button 
            style={{
              ...styles.btn, 
              ...styles.btnSecondary, 
              ...(isLoginHovered && styles.btnSecondaryHover) // Aplica el estilo hover si el estado es true
            }}
            onMouseEnter={() => setIsLoginHovered(true)}
            onMouseLeave={() => setIsLoginHovered(false)}
          >
            Iniciar Sesión
          </button>
          
          <button 
            style={{
              ...styles.btn, 
              ...styles.btnPrimary,
              ...(isRegisterHovered && styles.btnPrimaryHover) // Aplica el estilo hover si el estado es true
            }}
            onMouseEnter={() => setIsRegisterHovered(true)}
            onMouseLeave={() => setIsRegisterHovered(false)}
          >
            Registrarse
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
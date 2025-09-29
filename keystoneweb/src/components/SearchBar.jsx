import React, { useState } from 'react';

// --- Definición de Estilos (CSS-in-JS) ---
const styles = {
  searchContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center', // Centrar horizontalmente
    padding: '40px 20px',
    backgroundColor: '#f0f2f5', // Un fondo suave para diferenciar la sección
  },
  searchTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: '25px',
    textAlign: 'center',
    maxWidth: '800px', // Limitar ancho para legibilidad
  },
  searchForm: {
    display: 'flex',
    width: '100%',
    maxWidth: '600px', // Ancho máximo del campo de búsqueda
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // Sombra para dar profundidad
    overflow: 'hidden', // Asegura que los bordes redondeados se vean bien
  },
  searchInput: {
    flexGrow: 1, // Hace que el input ocupe el espacio restante
    border: 'none',
    padding: '1rem 1.2rem',
    fontSize: '1rem',
    outline: 'none', // Quitar el contorno al enfocar
    color: '#333',
  },
  searchIconContainer: {
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '1.2rem',
    color: '#6c757d',
  },
  searchButton: {
    backgroundColor: '#0056d2', // Azul principal
    color: '#fff',
    border: 'none',
    padding: '1rem 1.5rem',
    fontSize: '1.2rem',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButtonHover: {
    backgroundColor: '#0041a8', // Azul más oscuro al pasar el mouse
  },
  searchIcon: {
    // Estilos para el ícono de la lupa dentro del botón
    // Si usas Font Awesome o similar, esto no sería necesario
    width: '18px',
    height: '18px',
    fill: 'currentColor', // Hereda el color del texto del botón
  }
};

// --- Componente SearchBar ---
const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  // Función que se ejecuta cuando el usuario escribe en el input
  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Función que se ejecuta cuando se hace clic en el botón de búsqueda
  const handleSubmit = (event) => {
    event.preventDefault(); // Evita que la página se recargue
    console.log('Buscando:', searchTerm);
    // Aquí es donde integrarías la lógica real de búsqueda,
    // por ejemplo, redireccionar a una página de resultados o filtrar cursos.
  };

  return (
    <div style={styles.searchContainer}>
      <h2 style={styles.searchTitle}>Buscar 10,000+ programas de aprendizaje</h2>
      
      <form onSubmit={handleSubmit} style={styles.searchForm}>
        <div style={styles.searchIconContainer}>
          {/* Este es un SVG de una lupa simple. Puedes reemplazarlo por un ícono de Font Awesome si lo tienes. */}
          <svg style={styles.searchIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.1-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/>
          </svg>
        </div>
        
        <input
          type="text"
          placeholder="P. ej.: Aprendizaje Automático"
          value={searchTerm}
          onChange={handleChange}
          style={styles.searchInput}
        />
        
        <button
          type="submit"
          style={{
            ...styles.searchButton,
            ...(isButtonHovered && styles.searchButtonHover)
          }}
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
        >
          {/* Ícono de lupa para el botón, si es necesario. Para este ejemplo, solo el texto. */}
          <svg style={styles.searchIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.1-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/>
          </svg>
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
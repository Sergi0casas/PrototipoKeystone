import React from 'react';
import SearchBar from '../components/SearchBar'; // Nota: la ruta cambia a ../components/
import CourseCard from '../components/CourseCard';

// --- Definición de Estilos (CSS-in-JS) ---
const styles = {
  homePage: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  section: {
    width: '100%',
    maxWidth: '1200px',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px',
  },
  sectionSubtitle: {
    fontSize: '1.1rem',
    color: '#555',
    marginBottom: '30px',
    textAlign: 'center',
  },
  courseGrid: {
    display: 'flex',
    flexWrap: 'wrap', // Permite que las tarjetas pasen a la siguiente línea
    justifyContent: 'center', // Centra las tarjetas
    gap: '20px', // Espacio entre tarjetas
    width: '100%',
  },
  actionButtons: {
    marginTop: '30px',
    display: 'flex',
    gap: '15px',
  },
  btn: {
    padding: '0.8rem 1.5rem',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  btnPrimary: {
    backgroundColor: '#0056d2',
    color: '#fff',
  },
  btnSecondary: {
    backgroundColor: 'transparent',
    color: '#0056d2',
    border: '2px solid #0056d2',
  }
};

// --- Datos de Ejemplo para los Cursos ---
// En una aplicación real, estos datos vendrían de una API.
const popularCourses = [
  {
    id: 'google-data-analytics',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=500',
    skillTagText: 'Habilidades de IA',
    instructorLogo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    instructorName: 'Google',
    title: 'Análisis de datos de Google',
    level: 'Principiante',
    certificateType: 'Certificado profesional',
  },
  {
    id: 'google-project-management',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500',
    skillTagText: 'Habilidades de IA',
    instructorLogo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    instructorName: 'Google',
    title: 'Gestión de proyectos de Google',
    level: 'Principiante',
    certificateType: 'Certificado profesional',
  },
  {
    id: 'google-it-support',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500',
    skillTagText: 'Habilidades de IA',
    instructorLogo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    instructorName: 'Google',
    title: 'Soporte de TI de Google',
    level: 'Principiante',
    certificateType: 'Certificado profesional',
  },
  {
    id: 'google-ux-design',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=500',
    skillTagText: 'Habilidades de IA',
    instructorLogo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    instructorName: 'Google',
    title: 'Diseño de experiencia del usuario (UX) de Google',
    level: 'Principiante',
    certificateType: 'Certificado profesional',
  },
];

// --- Componente HomePage ---
const HomePage = () => {
  return (
    <div style={styles.homePage}>
      {/* 1. Sección del Buscador */}
      <SearchBar />

      {/* 2. Sección de Certificados Populares */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Certificados más populares</h2>
        <p style={styles.sectionSubtitle}>
          Explore nuestros programas más populares, prepárese para un trabajo en demanda.
        </p>
        <div style={styles.courseGrid}>
          {/* Mapeamos los datos de los cursos para renderizar un CourseCard por cada uno */}
          {popularCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        <div style={styles.actionButtons}>
          <button style={{...styles.btn, ...styles.btnPrimary}}>Mostrar 8 más</button>
          <button style={{...styles.btn, ...styles.btnSecondary}}>Ver todo</button>
        </div>
      </section>
      
      {/* Aquí podrías añadir más secciones en el futuro */}
    </div>
  );
};

export default HomePage;
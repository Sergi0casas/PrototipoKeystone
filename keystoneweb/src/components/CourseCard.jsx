import React, { useState } from 'react'; // <-- Cambio aquí

// --- Definición de Estilos (CSS-in-JS) ---
const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    overflow: 'hidden', // Asegura que la imagen no sobresalga de los bordes redondeados
    maxWidth: '300px', // Ancho máximo de la tarjeta (ajusta según necesites)
    margin: '15px', // Espacio alrededor de cada tarjeta cuando están en una cuadrícula
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
  },
  cardHover: {
    transform: 'translateY(-5px)', // Efecto de elevación al pasar el mouse
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.15)',
  },
  imageContainer: {
    width: '100%',
    height: '180px', // Altura fija para la imagen
    position: 'relative', // Para posicionar la etiqueta de habilidad
    overflow: 'hidden', // Recorta si la imagen es demasiado grande
  },
  courseImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover', // Cubre el contenedor manteniendo las proporciones
    display: 'block', // Elimina espacio extra debajo de la imagen
  },
  skillTag: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Fondo oscuro semitransparente
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  starIcon: {
    color: '#ffc107', // Color amarillo para la estrella
    fontSize: '1rem',
  },
  cardContent: {
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1, // Permite que el contenido ocupe el espacio disponible
  },
  instructorLogo: {
    width: '30px', // Tamaño del logo del instructor (ej. IBM)
    height: '30px',
    marginRight: '10px',
    objectFit: 'contain',
  },
  instructorSection: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '10px',
  },
  instructorName: {
    fontSize: '0.9rem',
    color: '#555',
    fontWeight: 'normal',
  },
  courseTitle: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px',
    lineHeight: '1.4',
  },
  courseMeta: {
    fontSize: '0.9rem',
    color: '#666',
    marginTop: 'auto', // Empuja esta sección hacia abajo en la tarjeta
  },
  metaItem: {
    display: 'inline-block',
    marginRight: '8px',
  },
  separator: {
    display: 'inline-block',
    margin: '0 5px',
    color: '#ccc',
  }
};

// --- Componente CourseCard ---
const CourseCard = ({ course }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Asegúrate de que las props tengan un valor por defecto o sean verificadas
  const { 
    id, 
    image, 
    skillTagText, 
    instructorLogo, 
    instructorName, 
    title, 
    level, 
    certificateType 
  } = course;

  return (
    <a 
      href={`/curso/${id}`} // Enlace a la página de detalle del curso
      style={{
        ...styles.card,
        ...(isHovered && styles.cardHover),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // onClick={() => console.log(`Clic en el curso: ${title}`)} // Lógica adicional al hacer clic
    >
      <div style={styles.imageContainer}>
        <img src={image} alt={title} style={styles.courseImage} />
        {skillTagText && (
          <div style={styles.skillTag}>
            <span style={styles.starIcon}>&#9733;</span> {/* Ícono de estrella unicode */}
            {skillTagText}
          </div>
        )}
      </div>
      <div style={styles.cardContent}>
        <div style={styles.instructorSection}>
          {instructorLogo && (
            <img src={instructorLogo} alt={instructorName} style={styles.instructorLogo} />
          )}
          <span style={styles.instructorName}>{instructorName}</span>
        </div>
        <h3 style={styles.courseTitle}>{title}</h3>
        <div style={styles.courseMeta}>
          <span style={styles.metaItem}>{level}</span>
          {certificateType && <span style={styles.separator}>&#183;</span>} {/* Punto separador */}
          {certificateType && <span style={styles.metaItem}>{certificateType}</span>}
        </div>
      </div>
    </a>
  );
};

export default CourseCard;
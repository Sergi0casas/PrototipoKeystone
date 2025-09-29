import React, { useState } from 'react';

// --- Definición de Estilos (CSS-in-JS) ---
const styles = {
  syllabusContainer: {
    width: '100%',
    maxWidth: '800px',
    margin: '20px auto',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: '#fff',
  },
  module: {
    borderBottom: '1px solid #e0e0e0',
  },
  moduleHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    cursor: 'pointer',
    backgroundColor: '#f8f9fa',
  },
  moduleTitle: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
  },
  moduleMeta: {
    fontSize: '0.9rem',
    color: '#555',
  },
  lessonsContainer: {
    padding: '0',
    margin: '0',
    listStyleType: 'none',
    maxHeight: '1000px', // Animación de altura
    overflow: 'hidden',
    transition: 'max-height 0.4s ease-in-out, padding 0.4s ease-in-out',
  },
  lessonsContainerCollapsed: {
    maxHeight: '0',
    padding: '0 1.5rem',
  },
  lessonItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    borderTop: '1px solid #f0f0f0',
    transition: 'background-color 0.2s ease',
  },
  lessonItemActive: {
    backgroundColor: '#e7f3ff', // Fondo azul claro para la lección activa
    fontWeight: 'bold',
    color: '#0056d2',
  },
  lessonIcon: {
    marginRight: '15px',
    fontSize: '1.2rem',
    color: '#0056d2',
  },
  lessonInfo: {
    flexGrow: 1,
  },
  lessonTitle: {
    fontSize: '1rem',
    color: '#333',
  },
  lessonDuration: {
    fontSize: '0.9rem',
    color: '#555',
  },
  expandIcon: {
    fontSize: '1.5rem',
    transition: 'transform 0.3s ease',
  },
  expandIconRotated: {
    transform: 'rotate(180deg)',
  },
};

// --- Sub-componente para cada módulo del temario ---
const SyllabusModule = ({ module, activeLessonId, onLessonClick }) => {
  const [isExpanded, setIsExpanded] = useState(true); // Por defecto, los módulos están expandidos

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div style={styles.module}>
      <header style={styles.moduleHeader} onClick={toggleExpansion}>
        <div>
          <h3 style={styles.moduleTitle}>{module.title}</h3>
          <span style={styles.moduleMeta}>{`${module.lessons.length} lecciones • ${module.duration}`}</span>
        </div>
        <span style={{...styles.expandIcon, ...(isExpanded ? styles.expandIconRotated : {})}}>
          &#9660; {/* Flecha hacia abajo */}
        </span>
      </header>
      <ul style={{...styles.lessonsContainer, ...(!isExpanded && styles.lessonsContainerCollapsed)}}>
        {module.lessons.map(lesson => (
          <li
            key={lesson.id}
            style={{
              ...styles.lessonItem,
              ...(lesson.id === activeLessonId && styles.lessonItemActive), // Resaltar lección activa
            }}
            onClick={() => onLessonClick(lesson.id)}
          >
            <span style={styles.lessonIcon}>
              {lesson.type === 'video' ? '▶️' : '📄'} {/* Ícono simple basado en el tipo */}
            </span>
            <div style={styles.lessonInfo}>
              <span style={styles.lessonTitle}>{lesson.title}</span>
            </div>
            <span style={styles.lessonDuration}>{lesson.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// --- Componente CourseSyllabus Principal ---
const CourseSyllabus = ({ syllabusData, activeLessonId, onLessonClick }) => {
  return (
    <div style={styles.syllabusContainer}>
      {syllabusData.map(module => (
        <SyllabusModule
          key={module.id}
          module={module}
          activeLessonId={activeLessonId}
          onLessonClick={onLessonClick}
        />
      ))}
    </div>
  );
};

export default CourseSyllabus;
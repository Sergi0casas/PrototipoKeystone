import React, { useState } from 'react';

// --- Definición de Estilos (CSS-in-JS) ---
const styles = {
  footer: {
    backgroundColor: '#f8f9fa',
    color: '#6c757d',
    padding: '40px 20px',
    borderTop: '1px solid #e0e0e0',
    marginTop: '40px', // Espacio para separarlo del contenido principal
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
  },
  linksContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap', // Para que se adapte en pantallas pequeñas
    width: '100%',
    marginBottom: '30px',
  },
  linkColumn: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: '150px',
    marginBottom: '20px',
  },
  columnTitle: {
    fontWeight: 'bold',
    color: '#343a40',
    marginBottom: '15px',
    fontSize: '1rem',
  },
  footerLink: {
    color: '#6c757d',
    textDecoration: 'none',
    marginBottom: '10px',
    fontSize: '0.9rem',
  },
  footerLinkHover: {
    color: '#0056d2', // El mismo azul del header para consistencia
    textDecoration: 'underline',
  },
  copyright: {
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #e9ecef',
    fontSize: '0.9rem',
    color: '#6c757d',
  }
};

// --- Sub-componente para manejar el hover de los enlaces ---
// Esto hace que el código del Footer principal sea más limpio.
const HoverLink = ({ href, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      style={{
        ...styles.footerLink,
        ...(isHovered && styles.footerLinkHover)
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </a>
  );
};

// --- Componente Footer Principal ---
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.linksContainer}>
          <div style={styles.linkColumn}>
            <h5 style={styles.columnTitle}>Leernos</h5>
            <HoverLink href="/about">Sobre nosotros</HoverLink>
            <HoverLink href="/careers">Trabaja con nosotros</HoverLink>
            <HoverLink href="/blog">Blog</HoverLink>
          </div>
          <div style={styles.linkColumn}>
            <h5 style={styles.columnTitle}>Comunidad</h5>
            <HoverLink href="/partners">Aliados</HoverLink>
            <HoverLink href="/professors">Conviértete en profesor</HoverLink>
            <HoverLink href="/community">Foros</HoverLink>
          </div>
          <div style={styles.linkColumn}>
            <h5 style={styles.columnTitle}>Soporte</h5>
            <HoverLink href="/help">Centro de Ayuda</HoverLink>
            <HoverLink href="/contact">Contáctanos</HoverLink>
            <HoverLink href="/privacy">Política de Privacidad</HoverLink>
            <HoverLink href="/terms">Términos de Servicio</HoverLink>
          </div>
        </div>
        <div style={styles.copyright}>
          &copy; {currentYear} Leernos, Inc. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
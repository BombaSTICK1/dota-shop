import React from 'react';

function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.headerContent}>
        <div style={styles.logoContainer}>
          <img 
            src="/Logo.png" 
            alt="DotaShop Logo" 
            style={styles.logo} 
          />
          <h1 style={styles.title}>DotaShop</h1>
        </div>
        <p style={styles.subtitle}>Лучшие предметы Dota 2 по выгодным ценам</p>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'relative',
    height: '300px',
    background: `
      linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)),
      url('https://vkplay.ru/hotbox/content_files/news/2022/08/17/cb19e7705cea41c5923845a9e17985af.jpg')
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
  },
  headerContent: {
    zIndex: 2,
    maxWidth: '1200px',
    width: '100%',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '15px',
  },
  logo: {
    height: '60px',
    filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.3))',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
    margin: 0,
  },
  subtitle: {
    fontSize: '1.3rem',
    margin: 0,
    textShadow: '1px 1px 3px rgba(0, 0, 0, 0.5)',
    opacity: 0.9,
  },
};

export default Header;
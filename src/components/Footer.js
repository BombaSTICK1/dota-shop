import React from 'react';

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.footerMain}>
          <div style={styles.logoSection}>
            <img 
              src="/Logo.png" 
              alt="DotaShop Logo" 
              style={styles.logo} 
            />
            <h3 style={styles.footerTitle}>DotaShop</h3>
          </div>
          <p style={styles.slogan}>Лучшие предметы для ваших любимых героев</p>
        </div>

        <div style={styles.footerColumns}>
          <div style={styles.column}>
            <h4 style={styles.columnTitle}>Контакты</h4>
            <p style={styles.contactItem}>Адрес: ул. Силтбрейкера, 3</p>
            <p style={styles.contactItem}>Почта: support@dotashop.com</p>
            <p style={styles.contactItem}>Телефон: +7 (800) 555-35-35</p>
          </div>

          <div style={styles.column}>
            <h4 style={styles.columnTitle}>Информация</h4>
            <p style={styles.link}>О магазине</p>
            <p style={styles.link}>Доставка и оплата</p>
            <p style={styles.link}>Гарантии</p>
          </div>

          <div style={styles.column}>
            <h4 style={styles.columnTitle}>Соцсети</h4>
            <div style={styles.socialLinks}>
              <p style={styles.link}>VK</p>
              <p style={styles.link}>Telegram</p>
              <p style={styles.link}>Discord</p>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.copyright}>
        <p>DotaShop © 2025. Все права защищены.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: `
      linear-gradient(rgba(0, 0, 0, 0.9), rgba(20, 20, 20, 0.95)),
      url('https://vkplay.ru/hotbox/content_files/news/2022/08/17/cb19e7705cea41c5923845a9e17985af.jpg')
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: '#f0f0f0',
    padding: '40px 20px 20px',
    marginTop: 'auto',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  footerMain: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '20px',
  },
  logoSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  logo: {
    height: '40px',
    filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.3))',
  },
  footerTitle: {
    fontSize: '1.8rem',
    margin: 0,
    color: '#fff',
    textShadow: '1px 1px 3px rgba(0, 0, 0, 0.8)',
  },
  slogan: {
    fontSize: '1.1rem',
    color: '#ccc',
    textAlign: 'center',
    maxWidth: '500px',
    margin: 0,
    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)',
  },
  footerColumns: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '30px',
  },
  column: {
    flex: '1',
    minWidth: '200px',
  },
  columnTitle: {
    fontSize: '1.2rem',
    color: '#fff',
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
  },
  contactItem: {
    margin: '8px 0',
    color: '#ddd',
    fontSize: '0.95rem',
  },
  link: {
    margin: '8px 0',
    color: '#ddd',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
    ':hover': {
      color: '#c62828',
    },
  },
  socialLinks: {
    display: 'flex',
    gap: '15px',
  },
  copyright: {
    textAlign: 'center',
    marginTop: '40px',
    paddingTop: '20px',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#aaa',
    fontSize: '0.9rem',
  },
};

export default Footer;
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleGoToProducts = () => {
    navigate('/products');
  };

  return (
    <main style={styles.main}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>DotaShop - Магазин предметов Dota 2</h1>
        <p style={styles.heroText}>Лучшие скины, арканы и редкие предметы для ваших любимых героев</p>
      </div>

      <section style={styles.section}>
        <h2 style={styles.title}>Почему выбирают нас?</h2>
        <div style={styles.cardsContainer}>
          <div style={styles.card}>
            <div style={styles.cardIcon}>🔥</div>
            <h3 style={styles.cardTitle}>Популярные предметы</h3>
            <p style={styles.cardText}>Топовые скины и арканы, которые ищут все игроки. Ограниченные предложения каждый день.</p>
          </div>
          <div style={styles.card}>
            <div style={styles.cardIcon}>⭐</div>
            <h3 style={styles.cardTitle}>Гарантия качества</h3>
            <p style={styles.cardText}>Все предметы проходят проверку на оригинальность. 100% защита от мошенников.</p>
          </div>
          <div style={styles.card}>
            <div style={styles.cardIcon}>⚡</div>
            <h3 style={styles.cardTitle}>Мгновенная доставка</h3>
            <p style={styles.cardText}>Получите свои предметы сразу после оплаты через Steam-трейд.</p>
          </div>
        </div>
      </section>

      <div style={styles.cta}>
        <h2 style={styles.ctaTitle}>Готовы улучшить свой Dota 2 опыт?</h2>
        <p style={styles.ctaText}>Присоединяйтесь к тысячам довольных игроков!</p>
        <button 
          style={styles.ctaButton}
          onClick={handleGoToProducts}
        >
          Перейти к товарам
        </button>
      </div>
    </main>
  );
}

const styles = {
  main: {
    padding: '0',
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: '#fff',
    fontFamily: '"Segoe UI", Roboto, sans-serif',
  },
  hero: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    color: '#fff',
    padding: '80px 20px',
    textAlign: 'center',
    marginBottom: '40px',
    borderRadius: '0 0 12px 12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  heroTitle: {
    fontSize: '2.8em',
    marginBottom: '20px',
    fontWeight: '700',
  },
  heroText: {
    fontSize: '1.3em',
    opacity: '0.9',
    maxWidth: '700px',
    margin: '0 auto',
  },
  section: {
    padding: '40px 20px',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2.2em',
    marginBottom: '30px',
    color: '#222',
    textAlign: 'center',
    fontWeight: '600',
  },
  cardsContainer: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '30px',
    marginBottom: '30px',
  },
  card: {
    flex: '1 1 300px',
    backgroundColor: '#ffffff',
    padding: '30px 25px',
    borderRadius: '12px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    maxWidth: '350px',
    ':hover': {
      transform: 'translateY(-10px)',
      boxShadow: '0 15px 30px rgba(0,0,0,0.12)',
    },
  },
  cardIcon: {
    fontSize: '2.5em',
    marginBottom: '20px',
  },
  cardTitle: {
    fontSize: '1.5em',
    marginBottom: '15px',
    color: '#c62828',
    fontWeight: '600',
  },
  cardText: {
    fontSize: '1em',
    lineHeight: '1.7',
    color: '#555',
  },
  cta: {
    background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%)',
    padding: '60px 20px',
    textAlign: 'center',
    borderRadius: '12px',
    margin: '40px 20px',
    boxShadow: 'inset 0 0 20px rgba(0,0,0,0.05)',
  },
  ctaTitle: {
    fontSize: '2em',
    marginBottom: '15px',
    color: '#222',
  },
  ctaText: {
    fontSize: '1.2em',
    marginBottom: '30px',
    color: '#555',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  ctaButton: {
    padding: '15px 40px',
    backgroundColor: '#c62828',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    fontSize: '1.1em',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 5px 15px rgba(198, 40, 40, 0.3)',
    ':hover': {
      backgroundColor: '#b71c1c',
      transform: 'translateY(-3px)',
      boxShadow: '0 8px 20px rgba(198, 40, 40, 0.4)',
    },
  },
};

export default Home;
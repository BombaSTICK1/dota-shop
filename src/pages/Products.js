import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

const sampleItems = [
  { 
    id: 1, 
    name: 'Arkana на Lina', 
    price: 1200, 
    rating: 4.8, 
    type: 'Arkana',
    image: 'https://i.ytimg.com/vi/3RyQwemNTZA/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGQgZChkMA8=&amp;rs=AOn4CLALPwx1VKwIqf5A_D4l0ss-UuNuug'
  },
  { 
    id: 2, 
    name: 'Сет на Juggernaut', 
    price: 850, 
    rating: 4.2, 
    type: 'Set',
    image: 'https://sun9-47.userapi.com/impg/-96-cENMpEkb2b7SJrpkF-cTAgH2mVWeniK4TA/xVOF2VHLFnI.jpg?size=1024x576&quality=96&sign=f90442b852a6a301f234f67ea1b42a7a&c_uniq_tag=YIE_f5Xm0XqU_xVI_VS_afhVkG1unMUZo-Al1YTKivw&type=album'
  },
  { 
    id: 3, 
    name: 'Костяной хук на Pudge', 
    price: 350, 
    rating: 4.5, 
    type: 'Immortal',
    image: 'https://avatars.mds.yandex.net/i?id=7d7a14ee311ae006a4382fc2798832f0b67f8bb7-12519862-images-thumbs&n=13'
  },
  { 
    id: 4, 
    name: 'Курьер Golden Baby Roshan', 
    price: 2300, 
    rating: 5.0, 
    type: 'Courier',
    image: 'https://avatars.dzeninfra.ru/get-zen_doc/1877958/pub_5e02129a2beb4900ade090c5_5e02138142b03d00ad8c75e1/scale_1200'
  },
  { 
    id: 5, 
    name: 'Аркана на Shadow Finde', 
    price: 1700, 
    rating: 5.0, 
    type: 'Arkana',
    image: 'https://i.ytimg.com/vi/3R9Yo7sYFVs/maxresdefault.jpg'
  },
  { 
    id: 6, 
    name: 'Папич', 
    price: 99999999999, 
    rating: 5.0, 
    type: 'Set',
    image: 'https://cybersport-img.cdnvideo.ru/images/og-jpg/plain/2d/2d114fe0-52dd-444b-8b00-36925244f18c.png'
  },
  { 
    id: 7, 
    name: 'Голова Инвокера', 
    price: 500, 
    rating: 5.0, 
    type: 'Immortal',
    image: 'https://sun9-5.userapi.com/impg/tB22263uuZjuefcOu2nNdCz8BjWrDsKWHDoUmA/iiTIY_yMcPs.jpg?size=600x400&quality=95&sign=1b290e57234cc4147f9ab6c7106c893d&type=album'
  },
  { 
    id: 8, 
    name: 'Сет на Огр Мага', 
    price: 42, 
    rating: 5.0, 
    type: 'Set',
    image: 'https://avatars.mds.yandex.net/i?id=0f6f1864b67fc074475b3816c3669140_l-5884239-images-thumbs&n=13'
  },
  { 
    id: 9, 
    name: 'Иван да ещё и Запара', 
    price: -1, 
    rating: 5.0, 
    type: 'Arkana',
    image: 'https://sun9-36.userapi.com/impg/QtnUpJMpQ8Ry9uXNocon3Zu-KP2mW4O7X885kg/c6n7UlhzmN0.jpg?size=1620x2160&quality=95&sign=f1c704c210c2fa2d893b8b0d48613bbf&type=album'
  },
];

const Products = () => {
  const { addToCart } = useContext(CartContext);
  const [filter, setFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [ratings, setRatings] = useState(() => {
    const savedRatings = localStorage.getItem('dota2ShopRatings');
    return savedRatings ? JSON.parse(savedRatings) : 
      sampleItems.reduce((acc, item) => ({ ...acc, [item.id]: item.rating }), {});
  });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  useEffect(() => {
    localStorage.setItem('dota2ShopRatings', JSON.stringify(ratings));
  }, [ratings]);

  const handleRate = (itemId, newRating) => {
    setRatings(prev => ({ ...prev, [itemId]: newRating }));
  };

  const filteredItems = sampleItems.filter(item => {
    const matchesType = !filter || item.type === filter;
    const matchesRating = !ratingFilter || ratings[item.id] >= ratingFilter;
    return matchesType && matchesRating;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} добавлен в корзину!`);
  };

  const getCardStyle = (itemId) => ({
    backgroundColor: hoveredCard === itemId ? '#f9f9f9' : '#fff',
    padding: '15px',
    borderRadius: '10px',
    width: '250px',
    boxShadow: hoveredCard === itemId ? '0 8px 20px rgba(0,0,0,0.15)' : '0 4px 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    transform: hoveredCard === itemId ? 'translateY(-5px)' : 'none',
  });

  const getImageStyle = (itemId) => ({
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '15px',
    transition: 'transform 0.5s ease',
    transform: hoveredCard === itemId ? 'scale(1.05)' : 'scale(1)',
  });

  const getButtonStyle = (itemId) => ({
    marginTop: '10px',
    padding: '8px 15px',
    backgroundColor: hoveredButton === itemId ? '#8e0000' : '#c62828',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    transform: hoveredButton === itemId ? 'translateY(-2px)' : 'none',
  });

  const getStarStyle = (itemId, star) => ({
    cursor: 'pointer',
    color: star <= ratings[itemId] ? '#ffc107' : '#ccc',
    fontSize: '20px',
    transition: 'color 0.2s ease',
  });

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Товары Dota 2</h2>

      <div style={styles.filters}>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Фильтр по типу: </label>
          <select 
            onChange={(e) => setFilter(e.target.value)} 
            value={filter}
            style={styles.select}
          >
            <option value="">Все</option>
            <option value="Arkana">Аркана</option>
            <option value="Set">Сет</option>
            <option value="Immortal">Immortal</option>
            <option value="Courier">Курьеры</option>
          </select>
        </div>

        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Минимальный рейтинг: </label>
          <select 
            onChange={(e) => setRatingFilter(Number(e.target.value))} 
            value={ratingFilter}
            style={styles.select}
          >
            <option value={0}>Любой</option>
            <option value={2}>2+</option>
            <option value={3}>3+</option>
            <option value={4}>4+</option>
            <option value={5}>5</option>
          </select>
        </div>
      </div>

      <div style={styles.cardContainer}>
        {filteredItems.map(item => (
          <div 
            key={item.id} 
            style={getCardStyle(item.id)}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img 
              src={item.image} 
              alt={item.name} 
              style={getImageStyle(item.id)}
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
              }}
            />
            <h3 style={styles.itemName}>{item.name}</h3>
            <p style={styles.price}>Цена: {item.price} ₽</p>
            <div style={styles.rating}>
              <span>Оценка: </span>
              {[1, 2, 3, 4, 5].map(star => (
                <span
                  key={star}
                  onClick={() => handleRate(item.id, star)}
                  style={getStarStyle(item.id, star)}
                >
                  ★
                </span>
              ))}
              <span style={styles.ratingValue}> ({(ratings[item.id] || item.rating).toFixed(1)})</span>
            </div>
            <button 
              style={getButtonStyle(item.id)}
              onMouseEnter={() => setHoveredButton(item.id)}
              onMouseLeave={() => setHoveredButton(null)}
              onClick={() => handleAddToCart(item)}
            >
              Добавить в корзину
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '2em',
    marginBottom: '25px',
    textAlign: 'center',
    color: '#333',
  },
  filters: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  filterLabel: {
    fontSize: '1rem',
    fontWeight: '500',
  },
  select: {
    padding: '8px 15px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    backgroundColor: '#fff',
    fontSize: '0.9rem',
    cursor: 'pointer',
  },
  cardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '25px',
    justifyContent: 'center',
  },
  itemName: {
    fontSize: '1.2em',
    margin: '10px 0',
    color: '#222',
  },
  price: {
    fontSize: '1.1em',
    fontWeight: 'bold',
    color: '#c62828',
    margin: '10px 0',
  },
  rating: {
    margin: '15px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '5px',
  },
  ratingValue: {
    fontSize: '0.9em',
    color: '#666',
    marginLeft: '5px',
  },
};

export default Products;
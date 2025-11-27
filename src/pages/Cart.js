import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity,
    clearCart 
  } = useContext(CartContext);
  
  const [total, setTotal] = useState(0);

  // Расчет общей суммы
  useEffect(() => {
    const sum = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    setTotal(sum);
  }, [cartItems]);

  // Увеличить количество товара
  const increaseQuantity = (id) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      updateQuantity(id, item.quantity + 1);
    }
  };

  // Уменьшить количество товара
  const decreaseQuantity = (id) => {
    const item = cartItems.find(item => item.id === id);
    if (item && item.quantity > 1) {
      updateQuantity(id, item.quantity - 1);
    }
  };

  // Оформить заказ
  const checkout = () => {
    alert(`Заказ на сумму ${total} ₽ оформлен!`);
    clearCart();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Ваша корзина</h2>
      
      {cartItems.length === 0 ? (
        <div style={styles.emptyCart}>
          <p style={styles.emptyText}>Ваша корзина пуста</p>
          <Link to="/products" style={styles.shopLink}>
            Перейти к товарам
          </Link>
        </div>
      ) : (
        <>
          <div style={styles.cartItems}>
            {cartItems.map(item => (
              <div key={item.id} style={styles.cartItem}>
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={styles.itemImage}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                  }}
                />
                <div style={styles.itemInfo}>
                  <h3 style={styles.itemName}>{item.name}</h3>
                  <p style={styles.itemPrice}>{item.price} ₽</p>
                  <div style={styles.quantityControl}>
                    <button 
                      style={styles.quantityButton}
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span style={styles.quantity}>{item.quantity}</span>
                    <button 
                      style={styles.quantityButton}
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button 
                  style={styles.removeButton}
                  onClick={() => removeFromCart(item.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div style={styles.summary}>
            <div style={styles.total}>
              <span>Итого:</span>
              <span style={styles.totalPrice}>{total} ₽</span>
            </div>
            <button 
              style={styles.checkoutButton}
              onClick={checkout}
            >
              Оформить заказ
            </button>
            <Link to="/products" style={styles.continueLink}>
              Продолжить покупки
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '30px 20px',
    minHeight: 'calc(100vh - 200px)',
  },
  title: {
    fontSize: '2em',
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '50px 0',
  },
  emptyText: {
    fontSize: '1.2em',
    marginBottom: '20px',
    color: '#555',
  },
  shopLink: {
    display: 'inline-block',
    padding: '10px 20px',
    backgroundColor: '#c62828',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '1em',
    transition: 'background-color 0.3s',
    ':hover': {
      backgroundColor: '#b71c1c',
    },
  },
  cartItems: {
    marginBottom: '30px',
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '15px',
    position: 'relative',
  },
  itemImage: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '4px',
    marginRight: '20px',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    margin: '0 0 5px 0',
    fontSize: '1.1em',
    color: '#222',
  },
  itemPrice: {
    margin: '0 0 10px 0',
    fontSize: '1em',
    color: '#c62828',
    fontWeight: 'bold',
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
  },
  quantityButton: {
    width: '30px',
    height: '30px',
    backgroundColor: '#f0f0f0',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1em',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: '#e0e0e0',
    },
    ':disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
  quantity: {
    margin: '0 10px',
    minWidth: '20px',
    textAlign: 'center',
  },
  removeButton: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '1.2em',
    cursor: 'pointer',
    color: '#999',
    transition: 'color 0.2s',
    ':hover': {
      color: '#c62828',
    },
  },
  summary: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.2em',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '1px solid #eee',
  },
  totalPrice: {
    fontWeight: 'bold',
    color: '#c62828',
  },
  checkoutButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#c62828',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1em',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '15px',
    transition: 'background-color 0.3s',
    ':hover': {
      backgroundColor: '#b71c1c',
    },
  },
  continueLink: {
    display: 'block',
    textAlign: 'center',
    color: '#666',
    textDecoration: 'none',
    fontSize: '0.9em',
    transition: 'color 0.2s',
    ':hover': {
      color: '#c62828',
    },
  },
};

export default Cart;
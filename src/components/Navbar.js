import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
      >
        Главная
      </NavLink>
      <NavLink 
        to="/products" 
        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
      >
        Товары
      </NavLink>
      <NavLink 
        to="/cart" 
        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
      >
        Корзина
      </NavLink>
    </nav>
  );
}

export default Navbar;
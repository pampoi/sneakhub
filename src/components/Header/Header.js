import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Search from '../Search/Search';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Header.css';

const Header = () => {
  const { getCartItemsCount } = useCart();
  const { getWishlistCount } = useWishlist();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <span className="logo-accent">Sneak</span>Hub
          </Link>

          {/* Search Component */}
          <div className="search-wrapper">
            <Search />
          </div>

          {/* Navigation */}
          <nav className="nav">
            <Link to="/" className="nav-link">Beranda</Link>
            <Link to="/products" className="nav-link">Koleksi</Link>
            <Link to="/categories" className="nav-link">Kategori</Link>
            <Link to="/about" className="nav-link">Tentang</Link>
          </nav>

          {/* User Actions */}
          <div className="user-actions">
            {/* Theme Toggle */}
            <ThemeToggle />
            
            {/* Wishlist Button */}
            <Link to="/wishlist" className="wishlist-button">
              <span className="wishlist-icon">💝</span>
              {getWishlistCount() > 0 && (
                <span className="wishlist-badge">{getWishlistCount()}</span>
              )}
            </Link>

            {/* Cart Button */}
            <Link to="/cart" className="cart-button">
              <span className="cart-icon">🛒</span>
              {getCartItemsCount() > 0 && (
                <span className="cart-badge">{getCartItemsCount()}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
import React, { useState } from 'react';
import { useWishlist } from '../../context/WishlistContext';
import './WishlistButton.css';

const WishlistButton = ({ product, size = 'medium', showLabel = false }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [isAnimating, setIsAnimating] = useState(false);

  const isProductInWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isProductInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const getButtonClass = () => {
    let className = `wishlist-btn ${size}`;
    if (isProductInWishlist) className += ' in-wishlist';
    if (isAnimating) className += ' animating';
    if (showLabel) className += ' with-label';
    return className;
  };

  const getHeartIcon = () => {
    if (isProductInWishlist) return '❤️';
    return isAnimating ? '💖' : '🤍';
  };

  const getButtonText = () => {
    if (showLabel) {
      return isProductInWishlist ? 'Disukai' : 'Suka';
    }
    return '';
  };

  return (
    <button
      onClick={handleWishlistToggle}
      className={getButtonClass()}
      title={isProductInWishlist ? 'Hapus dari wishlist' : 'Tambahkan ke wishlist'}
    >
      <span className="heart-icon">{getHeartIcon()}</span>
      {showLabel && <span className="wishlist-label">{getButtonText()}</span>}
    </button>
  );
};

export default WishlistButton;
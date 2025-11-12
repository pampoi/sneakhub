import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import WishlistButton from '../WishlistButton/WishlistButton';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!product.inStock) return;
    
    const productWithSize = {
      ...product,
      selectedSize: product.sizes[0],
      selectedColor: product.colors[0]
    };
    
    addToCart(productWithSize);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={`star ${index < Math.floor(rating) ? 'filled' : ''}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-container">
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image"
          />
          {!product.inStock && (
            <div className="out-of-stock-overlay">
              <span>Stok Habis</span>
            </div>
          )}
          <div className="product-category">
            {product.category}
          </div>
          
          {/* Wishlist Button */}
          <div className="product-wishlist-btn">
            <WishlistButton product={product} size="small" />
          </div>
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          
          <div className="product-rating">
            {renderStars(product.rating)}
            <span className="rating-text">({product.rating})</span>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-footer">
            <div className="product-price">{formatPrice(product.price)}</div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`add-to-cart-btn ${!product.inStock ? 'disabled' : ''}`}
            >
              {product.inStock ? '+' : 'Habis'}
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
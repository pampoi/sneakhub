import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    getCartTotal,
    getCartItemsCount 
  } = useCart();
  
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleQuantityChange = (productId, selectedSize, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId, selectedSize);
    } else {
      updateQuantity(productId, selectedSize, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      alert('Keranjang Anda kosong!');
      return;
    }
    navigate('/checkout');
  };

  const calculateSubtotal = () => {
    return cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const shippingCost = calculateSubtotal() > 500000 ? 0 : 25000;
  const total = calculateSubtotal() + shippingCost;

  if (cart.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-header">
            <h1>Keranjang Belanja</h1>
          </div>
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Keranjang Anda Kosong</h2>
            <p>Yuk, temukan sepatu impian Anda!</p>
            <Link to="/products" className="btn btn-primary">
              Jelajahi Koleksi
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Keranjang Belanja</h1>
          <p>{getCartItemsCount()} item di keranjang</p>
        </div>

        <div className="cart-content">
          {/* Cart Items */}
          <div className="cart-items">
            <div className="cart-items-header">
              <span>Produk</span>
              <span>Quantity</span>
              <span>Subtotal</span>
              <span>Aksi</span>
            </div>

            {cart.items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="cart-item">
                <div className="item-info">
                  <img src={item.image} alt={item.name} className="item-image" />
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <div className="item-variants">
                      <span className="variant">Size: {item.selectedSize}</span>
                      {item.selectedColor && (
                        <span className="variant">Warna: {item.selectedColor}</span>
                      )}
                    </div>
                    <div className="item-price">{formatPrice(item.price)}</div>
                  </div>
                </div>

                <div className="quantity-controls">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.selectedSize, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.selectedSize, item.quantity + 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>

                <div className="item-subtotal">
                  {formatPrice(item.price * item.quantity)}
                </div>

                <div className="item-actions">
                  <button
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                    className="remove-btn"
                    title="Hapus dari keranjang"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-actions">
              <Link to="/products" className="continue-shopping">
                ← Lanjutkan Belanja
              </Link>
              <button onClick={clearCart} className="clear-cart-btn">
                Hapus Semua
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h3>Ringkasan Pesanan</h3>
            
            <div className="summary-row">
              <span>Subtotal ({getCartItemsCount()} items):</span>
              <span>{formatPrice(calculateSubtotal())}</span>
            </div>
            
            <div className="summary-row">
              <span>Ongkos Kirim:</span>
              <span>
                {shippingCost === 0 ? (
                  <span className="free-shipping">Gratis</span>
                ) : (
                  formatPrice(shippingCost)
                )}
              </span>
            </div>

            {calculateSubtotal() < 500000 && (
              <div className="shipping-notice">
                💡 Tambah {formatPrice(500000 - calculateSubtotal())} lagi untuk gratis ongkir!
              </div>
            )}

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total:</span>
              <span className="total-price">{formatPrice(total)}</span>
            </div>

            <button onClick={handleCheckout} className="checkout-btn">
              Lanjut ke Checkout
            </button>

            <div className="security-features">
              <div className="security-item">
                <span className="security-icon">🔒</span>
                <span>Pembayaran Aman</span>
              </div>
              <div className="security-item">
                <span className="security-icon">🛡️</span>
                <span>Garansi 100% Original</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
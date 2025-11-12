import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import WishlistButton from '../../components/WishlistButton/WishlistButton';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist, moveToCart } = useWishlist();
  const cart = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleMoveToCart = (productId) => {
    moveToCart(productId, cart);
  };

  const handleMoveAllToCart = () => {
    wishlist.items.forEach(item => {
      moveToCart(item.id, cart);
    });
  };

  if (wishlist.items.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="wishlist-header">
            <h1>Wishlist Saya</h1>
          </div>
          <div className="empty-wishlist">
            <div className="empty-wishlist-icon">💝</div>
            <h2>Wishlist Anda Kosong</h2>
            <p>Tambahkan produk yang Anda sukai ke wishlist untuk menyimpannya di sini!</p>
            <Link to="/products" className="btn btn-primary">
              Jelajahi Produk
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>Wishlist Saya</h1>
          <p>{wishlist.items.length} produk disimpan</p>
        </div>

        <div className="wishlist-content">
          {/* Wishlist Actions */}
          <div className="wishlist-actions">
            <button onClick={handleMoveAllToCart} className="btn btn-primary">
              Pindahkan Semua ke Keranjang
            </button>
            <button onClick={clearWishlist} className="btn btn-outline">
              Hapus Semua
            </button>
          </div>

          {/* Wishlist Items */}
          <div className="wishlist-items">
            {wishlist.items.map(item => (
              <div key={item.id} className="wishlist-item">
                <Link to={`/product/${item.id}`} className="item-image">
                  <img src={item.image} alt={item.name} />
                </Link>

                <div className="item-details">
                  <Link to={`/product/${item.id}`} className="item-name">
                    {item.name}
                  </Link>
                  <div className="item-category">{item.category}</div>
                  <div className="item-price">{formatPrice(item.price)}</div>
                  <div className="item-meta">
                    <span>Added: {new Date(item.addedAt).toLocaleDateString('id-ID')}</span>
                  </div>
                </div>

                <div className="item-actions">
                  <button
                    onClick={() => handleMoveToCart(item.id)}
                    className="btn btn-cart"
                  >
                    + Keranjang
                  </button>
                  <WishlistButton 
                    product={item} 
                    size="medium" 
                    showLabel={false}
                  />
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="btn btn-remove"
                    title="Hapus dari wishlist"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Wishlist Summary */}
          <div className="wishlist-summary">
            <div className="summary-content">
              <h3>Tips Wishlist</h3>
              <ul>
                <li>✅ Simpan produk yang ingin Anda beli nanti</li>
                <li>✅ Dapatkan notifikasi ketika produk diskon</li>
                <li>✅ Bandingkan produk sebelum membeli</li>
                <li>✅ Bagikan wishlist dengan teman</li>
              </ul>
            </div>
          </div>

          {/* Continue Shopping */}
          <div className="continue-shopping">
            <Link to="/products" className="btn btn-outline">
              ← Lanjutkan Belanja
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
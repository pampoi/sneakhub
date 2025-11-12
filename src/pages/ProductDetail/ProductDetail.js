import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import WishlistButton from '../../components/WishlistButton/WishlistButton';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const product = products.find(p => p.id === parseInt(id));

  // Simulate loading delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="skeleton-line" style={{height: '40px', width: '200px', borderRadius: '8px', marginBottom: '2rem'}}></div>

          <div className="skeleton-product-detail">
            <div className="skeleton-detail-image"></div>
            
            <div className="skeleton-detail-content">
              <div className="skeleton-line" style={{height: '24px', width: '120px', borderRadius: '12px', marginBottom: '1rem'}}></div>
              <div className="skeleton-detail-title"></div>
              <div className="skeleton-line" style={{height: '20px', width: '150px', borderRadius: '4px', marginBottom: '1rem'}}></div>
              <div className="skeleton-detail-price"></div>
              
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="skeleton-detail-description"></div>
              ))}

              <div>
                <div className="skeleton-line" style={{height: '20px', width: '100px', marginBottom: '1rem'}}></div>
                <div className="skeleton-size-options">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="skeleton-size-option"></div>
                  ))}
                </div>
              </div>

              <div className="skeleton-action-buttons">
                <div className="skeleton-action-button"></div>
                <div className="skeleton-action-button"></div>
              </div>
            </div>
          </div>

          {/* Skeleton Related Products */}
          <section className="related-products">
            <div className="skeleton-section-header">
              <div className="skeleton-section-title"></div>
            </div>
            <div className="related-grid">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="related-product-card skeleton">
                  <div className="skeleton-line" style={{height: '150px', borderRadius: '6px', marginBottom: '1rem'}}></div>
                  <div className="skeleton-line" style={{height: '18px', width: '80%', margin: '0 auto 0.5rem'}}></div>
                  <div className="skeleton-line" style={{height: '20px', width: '60%', margin: '0 auto'}}></div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <div className="container">
          <div className="not-found-content">
            <h1>Produk Tidak Ditemukan</h1>
            <p>Maaf, produk yang Anda cari tidak tersedia.</p>
            <Link to="/products" className="btn btn-primary">
              Kembali ke Koleksi
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Pilih ukuran terlebih dahulu!');
      return;
    }
    
    const productWithSelection = {
      ...product,
      selectedSize,
      selectedColor: selectedColor || product.colors[0]
    };
    
    for (let i = 0; i < quantity; i++) {
      addToCart(productWithSelection);
    }
    setQuantity(1);
    setSelectedSize(null);
    setSelectedColor(null);
    
    alert(`${product.name} (Size: ${selectedSize}) berhasil ditambahkan ke keranjang!`);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert('Pilih ukuran terlebih dahulu!');
      return;
    }

    handleAddToCart();
    navigate('/cart');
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
    <div className="product-detail-page">
      <div className="container">
        <Link
          to="/products"
          className="back-link"
        >
          ← Kembali ke Koleksi
        </Link>

        <div className="product-detail-content">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              <img src={product.image} alt={product.name} />
              {/* Wishlist Button untuk Product Detail */}
              <div className="detail-wishlist-btn">
                <WishlistButton 
                  product={product} 
                  size="large" 
                  showLabel={true}
                />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <div className="product-category">{product.category}</div>
              {!product.inStock && (
                <div className="out-of-stock-badge">Stok Habis</div>
              )}
            </div>

            <h1 className="product-title">{product.name}</h1>

            <div className="product-rating">
              {renderStars(product.rating)}
              <span className="rating-value">({product.rating}) • 124 reviews</span>
            </div>

            <div className="product-price">
              {formatPrice(product.price)}
            </div>

            <p className="product-description">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="selection-section">
              <h3>Pilih Ukuran:</h3>
              <div className="size-options">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="selection-section">
                <h3>Pilih Warna:</h3>
                <div className="color-options">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selection */}
            <div className="selection-section">
              <h3>Quantity:</h3>
              <div className="quantity-selector">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity-display">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`btn btn-cart ${!product.inStock ? 'disabled' : ''}`}
              >
                <span className="btn-icon">🛒</span>
                Tambah ke Keranjang
              </button>
              
              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className={`btn btn-buy ${!product.inStock ? 'disabled' : ''}`}
              >
                Beli Sekarang
              </button>
            </div>

            {/* Product Features */}
            <div className="product-features">
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <div>
                  <strong>Gratis Ongkir</strong>
                  <p>Untuk pembelian di atas Rp 500.000</p>
                </div>
              </div>
              
              <div className="feature">
                <span className="feature-icon">🛡️</span>
                <div>
                  <strong>Garansi 1 Tahun</strong>
                  <p>100% produk original</p>
                </div>
              </div>
              
              <div className="feature">
                <span className="feature-icon">↩️</span>
                <div>
                  <strong>Return 30 Hari</strong>
                  <p>Garansi kepuasan pelanggan</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="related-products">
          <h2>Produk Serupa</h2>
          <div className="related-grid">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map(relatedProduct => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/product/${relatedProduct.id}`}
                  className="related-product-card"
                >
                  <img src={relatedProduct.image} alt={relatedProduct.name} />
                  <h4>{relatedProduct.name}</h4>
                  <p>{formatPrice(relatedProduct.price)}</p>
                </Link>
              ))
            }
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
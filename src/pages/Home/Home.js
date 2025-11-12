import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import SkeletonProductCard from '../../components/Skeleton/SkeletonProductCard';
import './Home.css';

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const featuredProducts = products.slice(0, 6);

  // Simulate loading delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="home">
        {/* Skeleton Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="skeleton-hero">
              <div className="skeleton-hero-title"></div>
              <div className="skeleton-hero-description"></div>
              <div className="skeleton-hero-buttons">
                <div className="skeleton-hero-button"></div>
                <div className="skeleton-hero-button"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Skeleton Features */}
        <section className="features">
          <div className="container">
            <div className="features-grid">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="feature-item skeleton">
                  <div className="skeleton-line" style={{width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto 1rem'}}></div>
                  <div className="skeleton-line" style={{height: '20px', width: '60%', margin: '0 auto 0.5rem'}}></div>
                  <div className="skeleton-line" style={{height: '16px', width: '80%', margin: '0 auto'}}></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skeleton Featured Products */}
        <section className="featured-products">
          <div className="container">
            <div className="skeleton-section-header">
              <div className="skeleton-section-title"></div>
              <div className="skeleton-section-subtitle"></div>
            </div>
            
            <div className="skeleton-product-list">
              {Array.from({ length: 6 }).map((_, index) => (
                <SkeletonProductCard key={index} />
              ))}
            </div>

            <div className="section-footer">
              <div className="skeleton-line" style={{height: '44px', width: '200px', borderRadius: '8px', margin: '0 auto'}}></div>
            </div>
          </div>
        </section>

        {/* Skeleton Categories */}
        <section className="categories">
          <div className="container">
            <div className="skeleton-section-header">
              <div className="skeleton-section-title"></div>
              <div className="skeleton-section-subtitle"></div>
            </div>
            
            <div className="categories-grid">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="category-card skeleton">
                  <div className="skeleton-line" style={{width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto 1rem'}}></div>
                  <div className="skeleton-line" style={{height: '20px', width: '70%', margin: '0 auto 0.5rem'}}></div>
                  <div className="skeleton-line" style={{height: '16px', width: '40%', margin: '0 auto'}}></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Temukan Style Anda
            </h1>
            <p className="hero-description">
              Koleksi sepatu terbaru dari brand ternama dengan kualitas premium 
              dan harga terbaik. Ekspresikan gaya Anda dengan SneakHub.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                Jelajahi Koleksi
              </Link>
              <Link to="/categories" className="btn btn-secondary">
                Lihat Kategori
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🚚</div>
              <h3>Gratis Ongkir</h3>
              <p>Gratis pengiriman untuk pembelian di atas Rp 500.000</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🛡️</div>
              <h3>Garansi Autentik</h3>
              <p>100% produk original dengan garansi resmi</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💬</div>
              <h3>Customer Service</h3>
              <p>Bantuan 24/7 untuk semua kebutuhan Anda</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2>Koleksi Terbaru</h2>
            <p>Temukan sepatu-sepatu terbaru dari koleksi kami</p>
          </div>
          
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="section-footer">
            <Link to="/products" className="btn btn-outline">
              Lihat Semua Produk
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <div className="section-header">
            <h2>Kategori Populer</h2>
            <p>Temukan sepatu berdasarkan kategori favorit Anda</p>
          </div>
          
          <div className="categories-grid">
            {categories.filter(cat => cat !== 'All').map(category => (
              <Link
                key={category}
                to={`/products?category=${category}`}
                className="category-card"
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Filter untuk kategori ${category} akan datang!`);
                }}
              >
                <div className="category-icon">👟</div>
                <h3>{category}</h3>
                <p>Explore</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
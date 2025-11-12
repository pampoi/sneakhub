import React from 'react';
import { Link } from 'react-router-dom';
import { categories, products } from '../../data/products';
import './Categories.css';

const Categories = () => {
  // Hitung jumlah produk per kategori
  const getProductCount = (category) => {
    if (category === 'All') return products.length;
    return products.filter(product => product.category === category).length;
  };

  // Dapatkan produk terbaru per kategori
  const getFeaturedProduct = (category) => {
    if (category === 'All') return products[0];
    const categoryProducts = products.filter(product => product.category === category);
    return categoryProducts[0] || products[0];
  };

  return (
    <div className="categories-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Kategori Sepatu</h1>
          <p>
            Jelajahi koleksi sepatu kami berdasarkan kategori. 
            Temukan style yang tepat untuk setiap kesempatan.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="categories-grid">
          {categories.map(category => {
            const featuredProduct = getFeaturedProduct(category);
            const productCount = getProductCount(category);
            
            return (
              <Link
                key={category}
                to={`/products?category=${category === 'All' ? '' : category}`}
                className="category-card"
              >
                <div className="category-image">
                  <img 
                    src={featuredProduct.image} 
                    alt={category}
                  />
                  <div className="category-overlay">
                    <span className="product-count">{productCount} Produk</span>
                  </div>
                </div>
                
                <div className="category-content">
                  <h3 className="category-name">{category}</h3>
                  <p className="category-description">
                    {category === 'All' && 'Semua koleksi sepatu terbaik dari berbagai brand'}
                    {category === 'Running' && 'Sepatu lari dengan teknologi terbaru untuk performa optimal'}
                    {category === 'Casual' && 'Sepatu sehari-hari yang nyaman dan stylish'}
                    {category === 'Basketball' && 'Sepatu basket dengan dukungan dan grip terbaik'}
                    {category === 'Skate' && 'Sepatu skateboard yang durable dan stylish'}
                    {category === 'Lifestyle' && 'Sepatu fashion untuk gaya urban modern'}
                  </p>
                  
                  <div className="category-features">
                    {category === 'Running' && (
                      <>
                        <span className="feature-tag">Cushioning</span>
                        <span className="feature-tag">Breathable</span>
                      </>
                    )}
                    {category === 'Casual' && (
                      <>
                        <span className="feature-tag">Comfort</span>
                        <span className="feature-tag">Style</span>
                      </>
                    )}
                    {category === 'Basketball' && (
                      <>
                        <span className="feature-tag">Ankle Support</span>
                        <span className="feature-tag">Grip</span>
                      </>
                    )}
                    {category === 'Skate' && (
                      <>
                        <span className="feature-tag">Durable</span>
                        <span className="feature-tag">Flexible</span>
                      </>
                    )}
                    {category === 'Lifestyle' && (
                      <>
                        <span className="feature-tag">Fashion</span>
                        <span className="feature-tag">Trendy</span>
                      </>
                    )}
                    {category === 'All' && (
                      <>
                        <span className="feature-tag">All Brands</span>
                        <span className="feature-tag">Various Styles</span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Category Stats */}
        <div className="category-stats">
          <h2>Koleksi Lengkap untuk Setiap Gaya</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">6+</div>
              <div className="stat-label">Kategori</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{products.length}+</div>
              <div className="stat-label">Produk</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Brand Ternama</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Original</div>
            </div>
          </div>
        </div>

        {/* Brand Showcase */}
        <div className="brands-section">
          <h2>Brand Partner Kami</h2>
          <div className="brands-grid">
            <div className="brand-logo">NIKE</div>
            <div className="brand-logo">ADIDAS</div>
            <div className="brand-logo">CONVERSE</div>
            <div className="brand-logo">VANS</div>
            <div className="brand-logo">NEW BALANCE</div>
            <div className="brand-logo">JORDAN</div>
            <div className="brand-logo">PUMA</div>
            <div className="brand-logo">REEBOK</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
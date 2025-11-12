import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products, categories } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import SkeletonProductCard from '../../components/Skeleton/SkeletonProductCard';
import './ProductList.css';

const ProductList = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  // Read URL parameters on component mount
  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    if (category) setSelectedCategory(category);
    if (search) setSearchTerm(search);
  }, [searchParams]);

  // Filter products berdasarkan category dan search term
  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && (searchTerm ? matchesSearch : true);
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    // Update URL parameter
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    // Update URL parameter
    if (term) {
      searchParams.set('search', term);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams);
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setSearchParams({});
  };

  // Render skeleton loading
  if (isLoading) {
    return (
      <div className="product-list-page">
        <div className="container">
          {/* Skeleton Header */}
          <div className="page-header">
            <div className="skeleton-line skeleton-section-title"></div>
            <div className="skeleton-line skeleton-section-subtitle"></div>
          </div>

          {/* Skeleton Filters */}
          <div className="filters-section skeleton">
            <div className="search-box">
              <div className="skeleton-line" style={{height: '44px', borderRadius: '25px'}}></div>
            </div>
            <div className="filter-controls">
              <div className="filter-group">
                <div className="skeleton-line" style={{height: '20px', width: '80px', marginBottom: '8px'}}></div>
                <div className="skeleton-line" style={{height: '40px', borderRadius: '6px'}}></div>
              </div>
              <div className="filter-group">
                <div className="skeleton-line" style={{height: '20px', width: '80px', marginBottom: '8px'}}></div>
                <div className="skeleton-line" style={{height: '40px', borderRadius: '6px'}}></div>
              </div>
            </div>
          </div>

          {/* Skeleton Products Grid */}
          <div className="skeleton-product-list">
            {Array.from({ length: 8 }).map((_, index) => (
              <SkeletonProductCard key={index} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>
            {searchTerm ? `Hasil Pencarian: "${searchTerm}"` : 'Koleksi Sepatu'}
          </h1>
          <p>
            {searchTerm 
              ? `Menemukan ${filteredProducts.length} produk untuk "${searchTerm}"`
              : 'Temukan sepatu impian Anda dari berbagai brand ternama'
            }
          </p>
        </div>

        {/* Active Filters */}
        {(selectedCategory !== 'All' || searchTerm) && (
          <div className="active-filters">
            <div className="filters-tags">
              {selectedCategory !== 'All' && (
                <span className="filter-tag">
                  Kategori: {selectedCategory}
                  <button onClick={() => handleCategoryChange('All')}>✕</button>
                </span>
              )}
              {searchTerm && (
                <span className="filter-tag">
                  Pencarian: "{searchTerm}"
                  <button onClick={() => handleSearchChange('')}>✕</button>
                </span>
              )}
            </div>
            <button onClick={clearFilters} className="clear-filters-btn">
              Hapus Semua Filter
            </button>
          </div>
        )}

        {/* Filters dan Search */}
        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari sepatu..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="filter-controls">
            <div className="filter-group">
              <label>Kategori:</label>
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Urutkan:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="name">Nama A-Z</option>
                <option value="price-low">Harga: Rendah ke Tinggi</option>
                <option value="price-high">Harga: Tinggi ke Rendah</option>
                <option value="rating">Rating Tertinggi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="results-info">
          <p>
            Menampilkan <strong>{filteredProducts.length}</strong> produk
            {selectedCategory !== 'All' && ` dalam kategori ${selectedCategory}`}
            {searchTerm && ` untuk "${searchTerm}"`}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <div className="no-products-icon">😔</div>
            <h3>Tidak ada produk yang ditemukan</h3>
            <p>Coba ubah filter atau kata kunci pencarian Anda</p>
            <button 
              onClick={clearFilters}
              className="btn btn-primary"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        )}

        {/* Back to Home */}
        <div className="back-home">
          <Link to="/" className="back-link">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
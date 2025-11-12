import React, { useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import './Search.css';

const Search = () => {
  const {
    searchTerm,
    setSearchTerm,
    suggestions,
    recentSearches,
    isSearchOpen,
    setIsSearchOpen,
    addToRecentSearches,
    clearRecentSearches,
    clearSearch
  } = useSearch();

  const navigate = useNavigate();
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsSearchOpen]);

  // Focus input when search opens
  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      addToRecentSearches(searchTerm.trim());
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
      setIsSearchOpen(false);
      clearSearch();
    }
  };

  const handleSuggestionClick = (product) => {
    addToRecentSearches(product.name);
    navigate(`/product/${product.id}`);
    setIsSearchOpen(false);
    clearSearch();
  };

  const handleRecentSearchClick = (term) => {
    setSearchTerm(term);
    navigate(`/products?search=${encodeURIComponent(term)}`);
    setIsSearchOpen(false);
    clearSearch();
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    if (!isSearchOpen) {
      setIsSearchOpen(true);
    }
  };

  const handleInputFocus = () => {
    setIsSearchOpen(true);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="search-container" ref={searchRef}>
      {/* Search Input */}
      <form onSubmit={handleSearchSubmit} className="search-form">
        <div className="search-input-wrapper">
          <input
            ref={inputRef}
            type="text"
            placeholder="Cari sepatu, brand, atau kategori..."
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            className="search-input"
          />
          <button type="submit" className="search-submit">
            🔍
          </button>
          {searchTerm && (
            <button
              type="button"
              onClick={clearSearch}
              className="search-clear"
            >
              ✕
            </button>
          )}
        </div>
      </form>

      {/* Search Dropdown */}
      {isSearchOpen && (
        <div className="search-dropdown">
          {/* Search Suggestions */}
          {searchTerm && suggestions.length > 0 && (
            <div className="suggestions-section">
              <div className="section-header">
                <span>Produk Terkait</span>
              </div>
              <div className="suggestions-list">
                {suggestions.map(product => (
                  <div
                    key={product.id}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(product)}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="suggestion-image"
                    />
                    <div className="suggestion-info">
                      <div className="suggestion-name">{product.name}</div>
                      <div className="suggestion-category">{product.category}</div>
                      <div className="suggestion-price">{formatPrice(product.price)}</div>
                    </div>
                    <div className="suggestion-arrow">→</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Searches */}
          {!searchTerm && recentSearches.length > 0 && (
            <div className="recent-searches-section">
              <div className="section-header">
                <span>Pencarian Terakhir</span>
                <button
                  onClick={clearRecentSearches}
                  className="clear-recent"
                >
                  Hapus
                </button>
              </div>
              <div className="recent-searches-list">
                {recentSearches.map((term, index) => (
                  <div
                    key={index}
                    className="recent-search-item"
                    onClick={() => handleRecentSearchClick(term)}
                  >
                    <span className="recent-icon">🕒</span>
                    <span className="recent-term">{term}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {searchTerm && suggestions.length === 0 && (
            <div className="no-results">
              <div className="no-results-icon">😔</div>
              <div className="no-results-text">
                <div>Tidak ada hasil untuk "{searchTerm}"</div>
                <div className="no-results-suggestion">
                  Coba kata kunci lain atau lihat <Link to="/products">semua produk</Link>
                </div>
              </div>
            </div>
          )}

          {/* Quick Categories */}
          {!searchTerm && (
            <div className="quick-categories">
              <div className="section-header">
                <span>Cari Berdasarkan Kategori</span>
              </div>
              <div className="categories-grid">
                {['Running', 'Casual', 'Basketball', 'Skate', 'Lifestyle'].map(category => (
                  <Link
                    key={category}
                    to={`/products?category=${category}`}
                    className="quick-category"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <span className="category-icon">👟</span>
                    <span>{category}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Search Tips */}
          <div className="search-tips">
            <div className="tips-header">Tips Pencarian:</div>
            <div className="tips-list">
              <span>Gunakan kata kunci spesifik</span>
              <span>Coba nama brand (Nike, Adidas, dll)</span>
              <span>Atau kategori (Running, Casual, dll)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
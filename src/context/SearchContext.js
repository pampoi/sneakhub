import React, { createContext, useContext, useState, useEffect } from 'react';
import { products } from '../data/products';

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Load recent searches from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('sneakhub_recent_searches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save recent searches to localStorage
  useEffect(() => {
    localStorage.setItem('sneakhub_recent_searches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  // Generate search suggestions
  useEffect(() => {
    if (searchTerm.length < 2) {
      setSuggestions([]);
      return;
    }

    const filtered = products
      .filter(product => {
        const searchLower = searchTerm.toLowerCase();
        return (
          product.name.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower)
        );
      })
      .slice(0, 8); // Limit to 8 suggestions

    setSuggestions(filtered);
  }, [searchTerm]);

  const addToRecentSearches = (term) => {
    if (!term.trim()) return;
    
    setRecentSearches(prev => {
      const filtered = prev.filter(item => item !== term);
      return [term, ...filtered].slice(0, 5); // Keep only 5 most recent
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSuggestions([]);
  };

  const value = {
    searchTerm,
    setSearchTerm,
    suggestions,
    recentSearches,
    isSearchOpen,
    setIsSearchOpen,
    addToRecentSearches,
    clearRecentSearches,
    clearSearch
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};
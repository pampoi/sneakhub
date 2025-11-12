import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { SearchProvider } from './context/SearchContext';
import { WishlistProvider } from './context/WishlistContext';
import { ThemeProvider } from './context/ThemeContext'; // Import baru
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import ProductList from './pages/ProductList/ProductList';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import OrderSuccess from './pages/OrderSuccess/OrderSuccess';
import Categories from './pages/Categories/Categories';
import About from './pages/About/About';
import Wishlist from './pages/Wishlist/Wishlist';
import './styles/globals.css';

function App() {
  return (
    <ThemeProvider> {/* Tambahkan ThemeProvider di paling luar */}
      <CartProvider>
        <SearchProvider>
          <WishlistProvider>
            <Router>
              <div className="App">
                <Header />
                <main>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<ProductList />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/order-success" element={<OrderSuccess />} />
                    <Route path="/categories" element={<Categories />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                  </Routes>
                </main>
              </div>
            </Router>
          </WishlistProvider>
        </SearchProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
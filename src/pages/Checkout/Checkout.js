import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, clearCart, getCartTotal, getCartItemsCount } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'credit-card',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const calculateSubtotal = () => {
    return cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const shippingCost = calculateSubtotal() > 500000 ? 0 : 25000;
  const total = calculateSubtotal() + shippingCost;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validasi form
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address) {
      alert('Harap lengkapi semua field yang wajib diisi!');
      return;
    }

    setIsProcessing(true);

    // Simulasi proses pembayaran
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulasi success
      alert('Pembayaran berhasil! Pesanan Anda sedang diproses.');
      clearCart();
      navigate('/order-success');
    } catch (error) {
      alert('Terjadi kesalahan saat memproses pembayaran. Silakan coba lagi.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-checkout">
            <h1>Keranjang Kosong</h1>
            <p>Anda belum memiliki items untuk checkout.</p>
            <button onClick={() => navigate('/products')} className="btn btn-primary">
              Mulai Belanja
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1>Checkout</h1>
          <p>Langkah terakhir untuk mendapatkan sepatu impian Anda!</p>
        </div>

        <div className="checkout-content">
          {/* Checkout Form */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit} className="checkout-form">
              {/* Shipping Information */}
              <div className="form-section">
                <h2>Informasi Pengiriman</h2>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="fullName">Nama Lengkap *</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Nomor Telepon *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="address">Alamat Lengkap *</label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows="3"
                      required
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="city">Kota *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="postalCode">Kode Pos *</label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="form-section">
                <h2>Metode Pembayaran</h2>
                
                <div className="payment-methods">
                  <label className="payment-method">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit-card"
                      checked={formData.paymentMethod === 'credit-card'}
                      onChange={handleInputChange}
                    />
                    <span className="payment-label">
                      <span className="payment-icon">💳</span>
                      Kartu Kredit
                    </span>
                  </label>

                  <label className="payment-method">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank-transfer"
                      checked={formData.paymentMethod === 'bank-transfer'}
                      onChange={handleInputChange}
                    />
                    <span className="payment-label">
                      <span className="payment-icon">🏦</span>
                      Transfer Bank
                    </span>
                  </label>

                  <label className="payment-method">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="ewallet"
                      checked={formData.paymentMethod === 'ewallet'}
                      onChange={handleInputChange}
                    />
                    <span className="payment-label">
                      <span className="payment-icon">📱</span>
                      E-Wallet
                    </span>
                  </label>
                </div>

                {/* Credit Card Details */}
                {formData.paymentMethod === 'credit-card' && (
                  <div className="card-details">
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="cardNumber">Nomor Kartu</label>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="cardExpiry">Masa Berlaku</label>
                        <input
                          type="text"
                          id="cardExpiry"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="cardCVC">CVC</label>
                        <input
                          type="text"
                          id="cardCVC"
                          name="cardCVC"
                          value={formData.cardCVC}
                          onChange={handleInputChange}
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                className="submit-order-btn"
                disabled={isProcessing}
              >
                {isProcessing ? 'Memproses...' : `Bayar ${formatPrice(total)}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h3>Pesanan Anda</h3>
            
            <div className="order-items">
              {cart.items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <div className="item-meta">
                      <span>Size: {item.selectedSize}</span>
                      {item.selectedColor && <span>Warna: {item.selectedColor}</span>}
                      <span>Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <div className="item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>{formatPrice(calculateSubtotal())}</span>
              </div>
              <div className="total-row">
                <span>Ongkos Kirim:</span>
                <span>
                  {shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="total-row final-total">
                <span>Total:</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="security-badge">
              <span className="security-icon">🔒</span>
              <span>Transaksi Anda aman dan terenkripsi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
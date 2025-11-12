import React from 'react';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {
  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-content">
          <div className="success-icon">🎉</div>
          <h1>Pesanan Berhasil!</h1>
          <p className="success-message">
            Terima kasih telah berbelanja di SneakHub. Pesanan Anda sedang diproses 
            dan akan segera dikirimkan.
          </p>
          
          <div className="order-details">
            <div className="detail-item">
              <span className="detail-label">No. Pesanan:</span>
              <span className="detail-value">SNK-{Date.now().toString().slice(-6)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Estimasi Pengiriman:</span>
              <span className="detail-value">2-3 hari kerja</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Status:</span>
              <span className="detail-value status-processing">Sedang Diproses</span>
            </div>
          </div>

          <div className="success-actions">
            <Link to="/products" className="btn btn-primary">
              Lanjutkan Belanja
            </Link>
            <Link to="/" className="btn btn-outline">
              Kembali ke Beranda
            </Link>
          </div>

          <div className="support-info">
            <p>
              Butuh bantuan? <Link to="/contact">Hubungi Customer Service</Link> kami 
              atau email ke <strong>support@sneakhub.com</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
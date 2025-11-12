import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Ahmad Wijaya',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
      description: 'Penggemar sneakers dengan pengalaman 10+ tahun di industri retail fashion.'
    },
    {
      id: 2,
      name: 'Sarah Santoso',
      role: 'Head of Merchandise',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200',
      description: 'Ahli dalam curating koleksi sneakers terbaik dari berbagai brand ternama.'
    },
    {
      id: 3,
      name: 'Budi Pratama',
      role: 'Customer Experience',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      description: 'Memastikan setiap pelanggan mendapatkan pengalaman berbelanja terbaik.'
    }
  ];

  const values = [
    {
      icon: '🛡️',
      title: '100% Original',
      description: 'Semua produk dijamin authentic dengan garansi resmi dari brand.'
    },
    {
      icon: '🚚',
      title: 'Fast Shipping',
      description: 'Pengiriman cepat ke seluruh Indonesia dengan packing aman dan rapi.'
    },
    {
      icon: '💬',
      title: 'Expert Support',
      description: 'Tim customer service siap membantu Anda 7 hari seminggu.'
    },
    {
      icon: '↩️',
      title: 'Easy Return',
      description: 'Kebijakan return yang mudah dan transparan untuk kenyamanan Anda.'
    }
  ];

  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="hero-content">
            <h1>Tentang SneakHub</h1>
            <p className="hero-subtitle">
              Destinasi utama para sneakerheads Indonesia untuk menemukan 
              sepatu impian dengan kualitas terjamin dan pelayanan terbaik.
            </p>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              👟 SneakHub Story
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="story-section">
          <div className="story-content">
            <h2>Cerita Kami</h2>
            <div className="story-text">
              <p>
                Berdiri sejak 2020, <strong>SneakHub</strong> lahir dari passion 
                terhadap sneakers culture yang terus berkembang di Indonesia. 
                Kami percaya bahwa sepatu bukan hanya alas kaki, tetapi juga 
                ekspresi gaya dan kepribadian.
              </p>
              <p>
                Dimulai dari small community di media sosial, kini SneakHub 
                telah berkembang menjadi platform terpercaya yang menghubungkan 
                ribuan sneakerheads dengan koleksi sepatu terbaik dari brand 
                ternama dunia.
              </p>
              <p>
                Visi kami sederhana: membuat setiap orang bisa menemukan 
                sepatu impian mereka dengan mudah, aman, dan menyenangkan.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="values-section">
          <h2>Nilai-Nilai Kami</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Team */}
        <section className="team-section">
          <h2>Tim Kami</h2>
          <p className="team-description">
            Dikelola oleh tim yang passionate tentang sneakers dan berkomitmen 
            memberikan pengalaman berbelanja terbaik untuk Anda.
          </p>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Pelanggan Bahagia</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Produk Terjual</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Kota di Indonesia</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99%</div>
              <div className="stat-label">Rating Positif</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-content">
            <h2>Siap Menemukan Sepatu Impian Anda?</h2>
            <p>
              Jelajahi koleksi lengkap kami dan temukan style yang tepat 
              untuk melengkapi setiap momen berharga.
            </p>
            <div className="cta-buttons">
              <Link to="/products" className="btn btn-primary">
                Jelajahi Koleksi
              </Link>
              <Link to="/categories" className="btn btn-outline">
                Lihat Kategori
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
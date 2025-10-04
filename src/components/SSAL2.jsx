import React, { useState, useEffect } from 'react';
import './SSAL2.css';

const SSAL2Website = () => {
  const [scrolled, setScrolled] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.pageYOffset;
      setScrolled(offset > 50);
      setParallaxOffset(offset * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="ssal2-container">
      {/* Navigation */}
      <nav className={`ssal2-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="ssal2-logo">SSAL-2</div>
        <ul className="ssal2-nav-links">
          {[
            { name: 'Ana Səhifə', id: 'home' },
            { name: 'Xidmətlər', id: 'services' },
            { name: 'Haqqımızda', id: 'about' },
            { name: 'Əlaqə', id: 'contact' },
          ].map((item) => (
            <li key={item.id}>
              <button
                className="ssal2-nav-link"
                onClick={() => scrollToSection(item.id)}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="ssal2-hero">
        <div 
          className="ssal2-hero-bg" 
          style={{ transform: `scale(1.1) translateY(${parallaxOffset}px)` }}
        />
        <div className="ssal2-hero-overlay" />
        <div className="ssal2-hero-content">
          <h1 className="ssal2-hero-title">SSAL-2</h1>
          <p className="ssal2-hero-subtitle">
            Azərbaycanın Elektrik Enerjisi Gələcəyi
          </p>
          <div className="ssal2-cta-buttons">
            <button
              onClick={() => scrollToSection('services')}
              className="ssal2-btn ssal2-btn-primary"
            >
              Xidmətlərimiz
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="ssal2-btn ssal2-btn-secondary"
            >
              Əlaqə Saxlayın
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="ssal2-services">
        <h2 className="ssal2-section-title">Xidmətlərimiz</h2>
        <p className="ssal2-section-subtitle">
          Müasir texnologiyalar və yüksək keyfiyyətli xidmətlərlə enerji sektorunda liderlik edirik
        </p>

        <div className="ssal2-cards-container">
          {[
            {
              icon: '⚡',
              title: 'Enerji Ötürülməsi',
              description: 'Yüksək gərginlikli elektrik ötürülməsi sistemləri və infrastruktur həlləri ilə etibarlı enerji təchizatı təmin edirik.',
            },
            {
              icon: '🔧',
              title: 'Texniki Xidmət',
              description: 'Professional mühəndis komandamız ilə elektrik şəbəkələrinin texniki xidməti və modernləşdirilməsi xidmətləri göstəririk.',
            },
            {
              icon: '💡',
              title: 'İnnovasiya Həlləri',
              description: 'Ağıllı şəbəkə texnologiyaları və enerji səmərəliliyi həlləri ilə gələcəyin enerji sistemlərini qururuq.',
            },
          ].map((service, index) => (
            <div key={index} className="ssal2-card">
              <div className="ssal2-card-icon">{service.icon}</div>
              <h3 className="ssal2-card-title">{service.title}</h3>
              <p className="ssal2-card-text">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="ssal2-stats">
        <div className="ssal2-stats-container">
          {[
            { number: '500+', label: 'Uğurlu Layihə' },
            { number: '1000+', label: 'Km Elektrik Xətti' },
            { number: '24/7', label: 'Dəstək Xidməti' },
            { number: '99.9%', label: 'Etibarlılıq' },
          ].map((stat, index) => (
            <div key={index}>
              <h2 className="ssal2-stat-number">{stat.number}</h2>
              <p className="ssal2-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="ssal2-about">
        <div className="ssal2-about-content">
          <h2 className="ssal2-section-title">Haqqımızda</h2>
          <p className="ssal2-about-text">
            SSAL-2 Azərbaycanda elektrik enerjisi sektorunda aparıcı şirkətlərdən biridir. 
            Biz müasir texnologiyalar və innovativ həllərlə ölkəmizin enerji təhlükəsizliyinə 
            töhfə veririk və gələcəyin enerji infrastrukturunu qururuq.
          </p>
          <p className="ssal2-about-text">
            Yüksək keyfiyyətli xidmət, etibarlılıq və müştəri məmnuniyyəti bizim əsas 
            prioritetlərimizdir. Professional komandamız hər zaman sizin xidmətinizdədir.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="ssal2-contact">
        <h2 className="ssal2-section-title">Əlaqə</h2>
        <p className="ssal2-section-subtitle">
          Bizimlə əlaqə saxlamaq üçün aşağıdakı məlumatlardan istifadə edə bilərsiniz
        </p>
        <div className="ssal2-contact-grid">
          {[
            { icon: '📞', title: 'Telefon', info: '+994 12 XXX XX XX' },
            { icon: '📧', title: 'Email', info: 'info@ssal2.az' },
            { icon: '📍', title: 'Ünvan', info: 'Bakı, Azərbaycan' },
          ].map((contact, index) => (
            <div key={index} className="ssal2-contact-card">
              <div className="ssal2-contact-icon">{contact.icon}</div>
              <h3 className="ssal2-contact-title">{contact.title}</h3>
              <p className="ssal2-contact-info">{contact.info}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="ssal2-footer">
        <p className="ssal2-footer-text">
          &copy; 2025 SSAL-2. Bütün hüquqlar qorunur.
        </p>
      </footer>
    </div>
  );
};

export default SSAL2Website;
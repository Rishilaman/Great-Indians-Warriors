import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { imageMap } from '../data/imageMap';
import './HeroSection.css';

const HeroSection = () => {
  const { t } = useTranslation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    { name: 'Shivaji Maharaj', image: imageMap.shivaji },
    { name: 'Ashoka the Great', image: imageMap.ashoka },
    { name: 'Rani Lakshmibai', image: imageMap.ranilakshmibai },
    { name: 'Maharana Pratap', image: imageMap.maharana },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight - 100, behavior: 'smooth' });
  };

  return (
    <div className="hero-section">
      <div className="hero-background">
        {heroImages.map((hero, index) => (
          <div
            key={index}
            className={`hero-image ${index === currentImageIndex ? 'active' : ''}`}
            style={{
              backgroundImage: `url(${hero.image})`,
            }}
          />
        ))}
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <h1 className="hero-title">{t('heroTitle') || 'Discover the Legends'}</h1>
        <p className="hero-subtitle">
          {t('heroSubtitle') ||
            'Explore the extraordinary lives of warriors, emperors, and freedom fighters who shaped India'}
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">15+</span>
            <span className="stat-label">{t('leaders') || 'Leaders'}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">2000+</span>
            <span className="stat-label">{t('yearsOfHistory') || 'Years'}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10+</span>
            <span className="stat-label">{t('dynasties') || 'Dynasties'}</span>
          </div>
        </div>
        <button className="hero-cta" onClick={scrollToContent}>
          {t('exploreStories') || 'Explore Stories'}
          <span className="arrow">↓</span>
        </button>
      </div>

      <div className="hero-indicators">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
            onClick={() => setCurrentImageIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;

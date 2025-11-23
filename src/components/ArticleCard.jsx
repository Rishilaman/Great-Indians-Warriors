import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './ArticleCard.css';

// Import all warrior images
import ashoka from '../assets/ashoka.jpg';
import bajirao from '../assets/bajirao.jpg';
import bappa from '../assets/bappa.jpg';
import chandragupta from '../assets/chandragupta.jpg';
import guru from '../assets/guru.jpg';
import krishnadevaraya from '../assets/krishnadevaraya.jpg';
import maharana from '../assets/maharana.jpg';
import porus from '../assets/porus.jpg';
import prithvi from '../assets/prithvi.jpg';
import rajaraja from '../assets/rajaraja.jpg';
import ranilakshmibai from '../assets/ranilakshmibai.jpg';
import ranjit from '../assets/ranjit.jpg';
import shambhaji from '../assets/shambhaji.jpg';
import shivaji from '../assets/shivaji.jpg';

// Map images to warrior IDs
const warriorImages = {
  ashoka,
  bajirao,
  bappa,
  chandragupta,
  guru,
  krishnadevaraya,
  maharana,
  porus,
  prithvi,
  rajaraja,
  ranilakshmibai,
  ranjit,
  shambhaji,
  shivaji,
};

// Era information for each leader
const leaderEras = {
  chandragupta: '340-297 BCE',
  ashoka: '304-232 BCE',
  porus: '4th century BCE',
  bappa: '8th century CE',
  prithvi: '1149-1192 CE',
  rajaraja: '985-1014 CE',
  krishnadevaraya: '1509-1529 CE',
  maharana: '1540-1597 CE',
  shivaji: '1630-1680 CE',
  shambhaji: '1657-1689 CE',
  guru: '1595-1644 CE',
  bajirao: '1700-1740 CE',
  ranjit: '1780-1839 CE',
  ranilakshmibai: '1828-1858 CE',
};

// Category tags for each leader
const leaderCategories = {
  chandragupta: 'Emperor',
  ashoka: 'Emperor',
  porus: 'King',
  bappa: 'Warrior',
  prithvi: 'Warrior',
  rajaraja: 'Emperor',
  krishnadevaraya: 'Emperor',
  maharana: 'Warrior',
  shivaji: 'Emperor',
  shambhaji: 'Warrior',
  guru: 'Spiritual Leader',
  bajirao: 'General',
  ranjit: 'Emperor',
  ranilakshmibai: 'Freedom Fighter',
};

const ArticleCard = ({ article }) => {
  const { id, title, summary } = article;
  const { t } = useTranslation();
  const navigate = useNavigate();
  const imageSrc = warriorImages[id];
  const era = leaderEras[id];
  const category = leaderCategories[id];
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/article/${id}`;
    if (navigator.share) {
      navigator
        .share({
          title: title,
          text: summary,
          url: url,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="article-card" onClick={() => navigate(`/article/${id}`)}>
      <div className="card-image-container">
        <img src={imageSrc} alt={title} className="article-image" />
        <div className="card-overlay">
          <span className="category-badge">{category}</span>
          <div className="card-actions">
            <button
              className={`action-icon bookmark ${isBookmarked ? 'active' : ''}`}
              onClick={handleBookmark}
              title={t('bookmark') || 'Bookmark'}
            >
              {isBookmarked ? '★' : '☆'}
            </button>
            <button
              className="action-icon share"
              onClick={handleShare}
              title={t('share') || 'Share'}
            >
              🔗
            </button>
          </div>
        </div>
      </div>

      <div className="card-content">
        <div className="card-header">
          <h2 className="card-title">{title}</h2>
          <span className="card-era">{era}</span>
        </div>
        <p className="card-summary">{summary}</p>

        <div className="card-footer">
          <Link
            to={`/article/${id}`}
            className="read-more-link"
            onClick={(e) => e.stopPropagation()}
          >
            {t('read-more-link') || 'Read More'}
            <span className="arrow">→</span>
          </Link>
          <div className="card-stats">
            <span className="stat-item" title="Views">
              👁️ {Math.floor(Math.random() * 5000) + 1000}
            </span>
          </div>
        </div>
      </div>

      <div className="card-shine"></div>
    </div>
  );
};

export default ArticleCard;

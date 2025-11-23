import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import LanguageSwitcher from '../components/LanguageSwitcher';
import Footer from '../components/Footer';
import articlesEn from '../data/articles.en.json';
import articlesHi from '../data/articles.hi.json';
import { imageMap } from '../data/imageMap';
import './ComparePage.css';

const getArticlesByLang = (lang) => {
  return lang === 'hi' ? articlesHi : articlesEn;
};

const ComparePage = () => {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const articles = getArticlesByLang(i18n.language);

  const [selectedLeaders, setSelectedLeaders] = useState([null, null]);
  const [dropdownOpen, setDropdownOpen] = useState([false, false]);

  const selectLeader = (index, leader) => {
    const newSelected = [...selectedLeaders];
    newSelected[index] = leader;
    setSelectedLeaders(newSelected);
    const newDropdown = [...dropdownOpen];
    newDropdown[index] = false;
    setDropdownOpen(newDropdown);
  };

  const toggleDropdown = (index) => {
    const newDropdown = [...dropdownOpen];
    newDropdown[index] = !newDropdown[index];
    setDropdownOpen(newDropdown);
  };

  const getEra = (id) => {
    const eras = {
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
    return eras[id] || 'Unknown';
  };

  const getRegion = (id) => {
    const regions = {
      chandragupta: 'North India',
      ashoka: 'Pan-India',
      porus: 'Punjab',
      bappa: 'Rajasthan',
      prithvi: 'Rajasthan',
      rajaraja: 'South India',
      krishnadevaraya: 'South India',
      maharana: 'Rajasthan',
      shivaji: 'Maharashtra',
      shambhaji: 'Maharashtra',
      guru: 'Punjab',
      bajirao: 'Maharashtra',
      ranjit: 'Punjab',
      ranilakshmibai: 'Central India',
    };
    return regions[id] || 'India';
  };

  return (
    <div className="compare-page">
      <LanguageSwitcher />
      <button className="back-button" onClick={() => navigate('/')}>
        ← {t('backToHome') || 'Back to Home'}
      </button>

      <h1 className="compare-title">{t('compareLeaders') || 'Compare Great Leaders'}</h1>
      <p className="compare-subtitle">
        {t('compareSubtitle') || 'Select two leaders to compare their achievements and legacy'}
      </p>

      <div className="compare-container">
        {[0, 1].map((index) => (
          <div key={index} className="compare-card">
            <div className="dropdown-container">
              <button className="select-button" onClick={() => toggleDropdown(index)}>
                {selectedLeaders[index]
                  ? selectedLeaders[index].title
                  : t('selectLeader') || 'Select a Leader'}
                <span className="dropdown-arrow">▼</span>
              </button>

              {dropdownOpen[index] && (
                <div className="dropdown-menu">
                  {articles.map((leader) => (
                    <div
                      key={leader.id}
                      className="dropdown-item"
                      onClick={() => selectLeader(index, leader)}
                    >
                      {leader.title}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedLeaders[index] && (
              <div className="leader-details">
                <div className="leader-image-container">
                  <img
                    src={imageMap[selectedLeaders[index].id]}
                    alt={selectedLeaders[index].title}
                    className="leader-image"
                  />
                </div>
                <h2 className="leader-name">{selectedLeaders[index].title}</h2>

                <div className="detail-section">
                  <h3>{t('era') || 'Era'}</h3>
                  <p>{getEra(selectedLeaders[index].id)}</p>
                </div>

                <div className="detail-section">
                  <h3>{t('region') || 'Region'}</h3>
                  <p>{getRegion(selectedLeaders[index].id)}</p>
                </div>

                <div className="detail-section">
                  <h3>{t('summary') || 'Summary'}</h3>
                  <p>{selectedLeaders[index].summary}</p>
                </div>

                <div className="detail-section">
                  <h3>{t('legacy') || 'Legacy'}</h3>
                  <p className="legacy-text">
                    {selectedLeaders[index].content.substring(0, 300)}...
                  </p>
                </div>

                <button
                  className="read-full-button"
                  onClick={() => navigate(`/article/${selectedLeaders[index].id}`)}
                >
                  {t('readFullStory') || 'Read Full Story'}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default ComparePage;

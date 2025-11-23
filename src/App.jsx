import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import HeroSection from './components/HeroSection';
import ArticleCard from './components/ArticleCard';
import LanguageSwitcher from './components/LanguageSwitcher';
import Footer from './components/Footer';
import articlesEn from './data/articles.en.json';
import articlesHi from './data/articles.hi.json';
import './App.css';

const getArticlesByLang = (lang) => {
  switch (lang) {
    case 'hi':
      return articlesHi;
    default:
      return articlesEn;
  }
};

function App() {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const articles = getArticlesByLang(i18n.language);

  return (
    <div className="app-container">
      <LanguageSwitcher />
      <HeroSection />

      <div className="content-section">
        <div className="section-header">
          <h1 className="main-title">{t('appTitle')}</h1>
          <div className="action-buttons">
            <button className="feature-button compare-btn" onClick={() => navigate('/compare')}>
              ⚔️ {t('compareLeaders') || 'Compare Leaders'}
            </button>
            <button className="feature-button quiz-btn" onClick={() => navigate('/quiz')}>
              🎯 {t('takeQuiz') || 'Take Quiz'}
            </button>
            <button className="feature-button resources-btn" onClick={() => navigate('/resources')}>
              📚 {t('resources') || 'Resources'}
            </button>
          </div>
        </div>

        <div className="card-grid">
          {articles.map((warrior) => (
            <ArticleCard key={warrior.id} article={warrior} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;

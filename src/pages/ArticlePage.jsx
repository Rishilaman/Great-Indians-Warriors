import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import articlesEn from '../data/articles.en.json';
import articlesHi from '../data/articles.hi.json';
import StoryButton from '../components/StoryButton';
import LanguageSwitcher from '../components/LanguageSwitcher';
import Footer from '../components/Footer';
import warriorImages from '../data/imageMap';
import './ArticlePage.css';

const getArticlesByLang = (lang) => {
  switch (lang) {
    case 'hi':
      return articlesHi;
    default:
      return articlesEn;
  }
};

const ArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();
  const articles = getArticlesByLang(i18n.language);
  const article = articles.find((a) => a.id === id);
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (!article) return <h2>Article not found</h2>;

  const imageSrc = warriorImages[id];
  const currentIndex = articles.findIndex((a) => a.id === id);
  const relatedArticles = articles.filter((a) => a.id !== id).slice(0, 3);

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Check out ${article.title} - ${article.summary}`;

    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    };

    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    // In a real app, save to localStorage or backend
  };

  return (
    <div className="article-page">
      <LanguageSwitcher />

      <div className="article-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← {t('backToHome') || 'Back to Home'}
        </button>

        <div className="article-actions">
          <button
            className={`action-btn bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
            onClick={toggleBookmark}
            title={t('bookmark') || 'Bookmark'}
          >
            {isBookmarked ? '★' : '☆'}
          </button>
          <button className="action-btn" onClick={handlePrint} title={t('print') || 'Print'}>
            🖨️
          </button>
        </div>
      </div>

      <div className="article-container">
        <nav className="breadcrumb">
          <span onClick={() => navigate('/')} className="breadcrumb-link">
            {t('home') || 'Home'}
          </span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{article.title}</span>
        </nav>

        <h1 className="article-title">{article.title}</h1>
        <p className="article-summary">{article.summary}</p>

        {imageSrc && (
          <div className="article-image-container">
            <img src={imageSrc} alt={article.title} className="article-image" />
          </div>
        )}

        <div className="share-section">
          <span className="share-label">{t('shareThisStory') || 'Share this story:'}</span>
          <div className="share-buttons">
            <button
              className="share-btn twitter"
              onClick={() => handleShare('twitter')}
              title="Share on Twitter"
            >
              🐦
            </button>
            <button
              className="share-btn facebook"
              onClick={() => handleShare('facebook')}
              title="Share on Facebook"
            >
              📘
            </button>
            <button
              className="share-btn whatsapp"
              onClick={() => handleShare('whatsapp')}
              title="Share on WhatsApp"
            >
              💬
            </button>
            <button
              className="share-btn linkedin"
              onClick={() => handleShare('linkedin')}
              title="Share on LinkedIn"
            >
              💼
            </button>
          </div>
        </div>

        <div className="article-content">{article.content}</div>

        <StoryButton text={article.content} />

        {article.wiki && (
          <div className="wiki-section">
            <a href={article.wiki} target="_blank" rel="noopener noreferrer" className="wiki-link">
              📖 {t('readMoreOnWikipedia') || 'Read more on Wikipedia'}
            </a>
          </div>
        )}

        <div className="related-section">
          <h2 className="related-title">{t('relatedLeaders') || 'Related Leaders'}</h2>
          <div className="related-grid">
            {relatedArticles.map((related) => (
              <div
                key={related.id}
                className="related-card"
                onClick={() => navigate(`/article/${related.id}`)}
              >
                <img
                  src={warriorImages[related.id]}
                  alt={related.title}
                  className="related-image"
                />
                <h3 className="related-name">{related.title}</h3>
                <p className="related-summary">{related.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ArticlePage;

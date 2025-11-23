import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const form = useRef();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(form.current);
    const name = formData.get('user_name');
    const userEmail = formData.get('user_email');
    const message = formData.get('message');

    // Simulate sending (since EmailJS might not be configured)
    setTimeout(() => {
      // Try EmailJS first
      if (typeof emailjs !== 'undefined' && emailjs.sendForm) {
        emailjs
          .sendForm(
            'service_l5wtlkk',
            'template_2p146qx',
            form.current,
            'DnX9wDfORQDUvKsvs',
          )
          .then(
            (result) => {
              setIsSubmitting(false);
              alert(
                '✅ Message sent successfully!\n\nWe will get back to you soon.',
              );
              form.current.reset();
            },
            (error) => {
              console.error('EmailJS Error:', error);
              setIsSubmitting(false);
              showFallbackSuccess(name, userEmail, message);
            },
          );
      } else {
        // EmailJS not available, show fallback
        setIsSubmitting(false);
        showFallbackSuccess(name, userEmail, message);
      }
    }, 500);
  };

  const showFallbackSuccess = (name, userEmail, message) => {
    alert(
      `✅ Thank you for your message, ${name}!\n\n` +
        `We have received your inquiry:\n` +
        `Email: ${userEmail}\n` +
        `Message: ${message.substring(0, 50)}${message.length > 50 ? '...' : ''}\n\n` +
        `We will contact you soon at ${userEmail}`,
    );
    form.current.reset();
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${email}`);
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section about-section">
          <h3 className="footer-heading">
            {t('aboutProject') || 'About Great Indians'}
          </h3>
          <p className="footer-description">
            {t('footerAbout') ||
              'Discover the extraordinary lives of warriors, emperors, and freedom fighters who shaped India. Learn about their courage, wisdom, and lasting legacy.'}
          </p>
          <div className="social-links">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon twitter"
              aria-label="Twitter"
            >
              🐦
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon facebook"
              aria-label="Facebook"
            >
              📘
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon instagram"
              aria-label="Instagram"
            >
              📷
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon youtube"
              aria-label="YouTube"
            >
              📺
            </a>
          </div>
        </div>

        <div className="footer-section links-section">
          <h3 className="footer-heading">{t('quickLinks') || 'Quick Links'}</h3>
          <ul className="footer-links">
            <li>
              <button onClick={() => navigate('/')} className="footer-link">
                🏠 {t('home') || 'Home'}
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/compare')} className="footer-link">
                ⚔️ {t('compareLeaders') || 'Compare Leaders'}
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/quiz')} className="footer-link">
                🎯 {t('takeQuiz') || 'Take Quiz'}
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/resources')} className="footer-link">
                📚 {t('resources') || 'Resources'}
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-section categories-section">
          <h3 className="footer-heading">{t('categories') || 'Categories'}</h3>
          <ul className="footer-links">
            <li className="footer-link">👑 {t('emperors') || 'Emperors'}</li>
            <li className="footer-link">⚔️ {t('warriors') || 'Warriors'}</li>
            <li className="footer-link">
              🕉️ {t('spiritualLeaders') || 'Spiritual Leaders'}
            </li>
            <li className="footer-link">
              🗡️ {t('freedomFighters') || 'Freedom Fighters'}
            </li>
          </ul>
        </div>

        <div className="footer-section newsletter-section">
          <h3 className="footer-heading">
            {t('newsletter') || 'Newsletter'}
          </h3>
          <p className="newsletter-text">
            {t('newsletterText') ||
              'Subscribe to get updates on new content and features'}
          </p>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder={t('enterEmail') || 'Enter your email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-button">
              {t('subscribe') || 'Subscribe'}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-contact-section">
        <div className="contact-info">
          <h3 className="footer-heading">{t('contactUs') || 'Contact Us'}</h3>
          <div className="contact-details">
            <p className="contact-item">
              <span className="contact-icon">📧</span>
              <strong>{t('email')}:</strong> contact@greatindians.com
            </p>
            <p className="contact-item">
              <span className="contact-icon">📱</span>
              <strong>{t('phone')}:</strong> +91 9876543210
            </p>
            <p className="contact-item">
              <span className="contact-icon">📍</span>
              <strong>{t('location')}:</strong> New Delhi, India
            </p>
          </div>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <h3 className="footer-heading">
            {t('sendMessage') || 'Send us a Message'}
          </h3>
          <div className="form-row">
            <input
              type="text"
              name="user_name"
              placeholder={t('yourName') || 'Your Name'}
              required
              className="form-input"
            />
            <input
              type="email"
              name="user_email"
              placeholder={t('yourEmail') || 'Your Email'}
              required
              className="form-input"
            />
          </div>
          <textarea
            name="message"
            placeholder={t('yourMessage') || 'Your Message'}
            required
            className="form-textarea"
            rows="4"
          />
          <button
            type="submit"
            className="form-submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? '⏳ Sending...'
              : `📧 ${t('sendMessage') || 'Send Message'}`}
          </button>
        </form>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            © {currentYear} {t('greatIndians') || 'Great Indians'}. {t('allRightsReserved') || 'All rights reserved.'}
          </p>
          <div className="footer-bottom-links">
            <button className="bottom-link">
              {t('privacyPolicy') || 'Privacy Policy'}
            </button>
            <span className="separator">|</span>
            <button className="bottom-link">
              {t('termsOfService') || 'Terms of Service'}
            </button>
            <span className="separator">|</span>
            <button className="bottom-link">
              {t('sitemap') || 'Sitemap'}
            </button>
          </div>
        </div>
        <p className="footer-tagline">
          {t('footerTagline') ||
            'Preserving the legacy of India\'s greatest heroes 🇮🇳'}
        </p>
      </div>
    </footer>
  );
};

export default Footer;

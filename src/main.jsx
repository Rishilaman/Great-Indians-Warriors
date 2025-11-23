import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import ArticlePage from './pages/ArticlePage';
import ComparePage from './pages/ComparePage';
import QuizPage from './pages/QuizPage';
import ResourcesPage from './pages/ResourcesPage';
import './i18n';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/article/:id" element={<ArticlePage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);

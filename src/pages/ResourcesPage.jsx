import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import LanguageSwitcher from '../components/LanguageSwitcher';
import Footer from '../components/Footer';
import './ResourcesPage.css';

const ResourcesPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('factsheets');

  const factSheets = [
    {
      id: 1,
      title: 'Ancient Indian Empires',
      description: 'Comprehensive guide to Maurya, Gupta, and other ancient empires',
      pages: 12,
      category: 'History',
    },
    {
      id: 2,
      title: 'Medieval Warriors & Kings',
      description: 'Detailed profiles of Rajput and Maratha warriors',
      pages: 15,
      category: 'Biography',
    },
    {
      id: 3,
      title: 'Freedom Fighters Timeline',
      description: 'Chronological overview of India\'s independence movement',
      pages: 10,
      category: 'Timeline',
    },
    {
      id: 4,
      title: 'Military Strategies & Tactics',
      description: 'Analysis of guerrilla warfare and battle strategies',
      pages: 8,
      category: 'Military',
    },
  ];

  const teacherResources = [
    {
      id: 1,
      title: 'Lesson Plan: Ancient India',
      duration: '45 minutes',
      grade: 'Grades 6-8',
      topics: ['Maurya Empire', 'Ashoka', 'Buddhism'],
    },
    {
      id: 2,
      title: 'Lesson Plan: Rajput Valor',
      duration: '60 minutes',
      grade: 'Grades 8-10',
      topics: ['Maharana Pratap', 'Battle of Haldighati', 'Rajput Culture'],
    },
    {
      id: 3,
      title: 'Lesson Plan: Maratha Empire',
      duration: '50 minutes',
      grade: 'Grades 9-12',
      topics: ['Shivaji Maharaj', 'Guerrilla Warfare', 'Administration'],
    },
  ];

  const projectIdeas = [
    {
      id: 1,
      title: 'Create a Historical Timeline',
      difficulty: 'Easy',
      description: 'Design a visual timeline showing the chronology of great Indian leaders',
      materials: ['Chart paper', 'Markers', 'Historical dates'],
    },
    {
      id: 2,
      title: 'Biography Presentation',
      difficulty: 'Medium',
      description: 'Research and present a detailed biography of your favorite leader',
      materials: ['Research materials', 'Presentation software', 'Images'],
    },
    {
      id: 3,
      title: 'Battle Strategy Analysis',
      difficulty: 'Hard',
      description: 'Analyze military strategies used in famous Indian battles',
      materials: ['Maps', 'Historical texts', 'Analysis tools'],
    },
    {
      id: 4,
      title: 'Cultural Heritage Poster',
      difficulty: 'Easy',
      description: 'Create a poster showcasing the cultural contributions of Indian empires',
      materials: ['Poster board', 'Art supplies', 'Historical images'],
    },
  ];

  const bibliography = [
    {
      category: 'Books',
      items: [
        'The Wonder That Was India - A.L. Basham',
        'India After Gandhi - Ramachandra Guha',
        'The Discovery of India - Jawaharlal Nehru',
        'Shivaji: The Great Maratha - Ranjit Desai',
      ],
    },
    {
      category: 'Online Resources',
      items: [
        'National Archives of India',
        'Archaeological Survey of India',
        'Indian History Congress',
        'Ancient History Encyclopedia',
      ],
    },
    {
      category: 'Documentaries',
      items: [
        'The Story of India - BBC',
        'Bharat Ek Khoj - Doordarshan',
        'India: The Empire of the Spirit',
        'Warriors of Ancient India',
      ],
    },
  ];

  const handleDownload = (title) => {
    alert(`Downloading: ${title}\n\nNote: This is a demo. In production, this would download a PDF file.`);
  };

  return (
    <div className="resources-page">
      <LanguageSwitcher />
      <button className="back-button" onClick={() => navigate('/')}>
        ← {t('backToHome') || 'Back to Home'}
      </button>

      <div className="resources-container">
        <h1 className="resources-title">
          {t('educationalResources') || 'Educational Resources'}
        </h1>
        <p className="resources-subtitle">
          {t('resourcesSubtitle') ||
            'Download materials, lesson plans, and project ideas for learning'}
        </p>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'factsheets' ? 'active' : ''}`}
            onClick={() => setActiveTab('factsheets')}
          >
            📄 {t('factSheets') || 'Fact Sheets'}
          </button>
          <button
            className={`tab ${activeTab === 'teachers' ? 'active' : ''}`}
            onClick={() => setActiveTab('teachers')}
          >
            👨‍🏫 {t('teacherResources') || 'Teacher Resources'}
          </button>
          <button
            className={`tab ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            🎨 {t('projectIdeas') || 'Project Ideas'}
          </button>
          <button
            className={`tab ${activeTab === 'bibliography' ? 'active' : ''}`}
            onClick={() => setActiveTab('bibliography')}
          >
            📚 {t('bibliography') || 'Bibliography'}
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'factsheets' && (
            <div className="factsheets-grid">
              {factSheets.map((sheet) => (
                <div key={sheet.id} className="resource-card">
                  <div className="resource-icon">📄</div>
                  <h3 className="resource-title">{sheet.title}</h3>
                  <p className="resource-description">{sheet.description}</p>
                  <div className="resource-meta">
                    <span className="meta-badge">{sheet.category}</span>
                    <span className="meta-pages">{sheet.pages} pages</span>
                  </div>
                  <button
                    className="download-button"
                    onClick={() => handleDownload(sheet.title)}
                  >
                    ⬇️ {t('download') || 'Download PDF'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'teachers' && (
            <div className="teachers-grid">
              {teacherResources.map((resource) => (
                <div key={resource.id} className="lesson-card">
                  <div className="lesson-header">
                    <h3 className="lesson-title">{resource.title}</h3>
                    <span className="lesson-grade">{resource.grade}</span>
                  </div>
                  <div className="lesson-duration">
                    ⏱️ {resource.duration}
                  </div>
                  <div className="lesson-topics">
                    <strong>{t('topics') || 'Topics'}:</strong>
                    <ul>
                      {resource.topics.map((topic, index) => (
                        <li key={index}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    className="download-button"
                    onClick={() => handleDownload(resource.title)}
                  >
                    ⬇️ {t('downloadLesson') || 'Download Lesson Plan'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="projects-grid">
              {projectIdeas.map((project) => (
                <div key={project.id} className="project-card">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <span className={`difficulty ${project.difficulty.toLowerCase()}`}>
                      {project.difficulty}
                    </span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-materials">
                    <strong>{t('materials') || 'Materials Needed'}:</strong>
                    <ul>
                      {project.materials.map((material, index) => (
                        <li key={index}>{material}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    className="view-button"
                    onClick={() =>
                      alert(`Full project details for: ${project.title}`)
                    }
                  >
                    👁️ {t('viewDetails') || 'View Full Details'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'bibliography' && (
            <div className="bibliography-section">
              {bibliography.map((section, index) => (
                <div key={index} className="biblio-category">
                  <h3 className="biblio-title">{section.category}</h3>
                  <ul className="biblio-list">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="biblio-item">
                        <span className="biblio-bullet">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ResourcesPage;

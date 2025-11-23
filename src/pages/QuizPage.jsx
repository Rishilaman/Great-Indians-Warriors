import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import LanguageSwitcher from '../components/LanguageSwitcher';
import Footer from '../components/Footer';
import './QuizPage.css';

const quizQuestions = [
  {
    id: 1,
    question: 'Who founded the Maurya Empire?',
    options: ['Ashoka', 'Chandragupta Maurya', 'Bindusara', 'Chanakya'],
    correct: 1,
    explanation:
      'Chandragupta Maurya founded the Maurya Empire around 321 BCE with the help of his mentor Chanakya.',
  },
  {
    id: 2,
    question: 'Which battle is Maharana Pratap most famous for?',
    options: ['Battle of Panipat', 'Battle of Haldighati', 'Battle of Tarain', 'Battle of Plassey'],
    correct: 1,
    explanation:
      'The Battle of Haldighati (1576) was fought between Maharana Pratap and the Mughal forces led by Raja Man Singh.',
  },
  {
    id: 3,
    question: 'Who was known as the "Lion of Punjab"?',
    options: ['Guru Hargobind', 'Ranjit Singh', 'Banda Singh Bahadur', 'Guru Gobind Singh'],
    correct: 1,
    explanation:
      'Maharaja Ranjit Singh was called the "Lion of Punjab" and founded the Sikh Empire.',
  },
  {
    id: 4,
    question: 'Which emperor spread Buddhism across Asia?',
    options: ['Chandragupta Maurya', 'Harsha', 'Ashoka the Great', 'Kanishka'],
    correct: 2,
    explanation:
      'Ashoka the Great embraced Buddhism after the Kalinga War and sent missionaries across Asia.',
  },
  {
    id: 5,
    question: 'Who built the Brihadeeswara Temple?',
    options: ['Krishnadevaraya', 'Raja Raja Chola I', 'Rajaraja II', 'Kulottunga Chola'],
    correct: 1,
    explanation: 'Raja Raja Chola I built the magnificent Brihadeeswara Temple in Thanjavur.',
  },
  {
    id: 6,
    question: 'Which queen fought against the British in 1857?',
    options: ['Rani Durgavati', 'Rani Lakshmibai', 'Rani Padmini', 'Ahilyabai Holkar'],
    correct: 1,
    explanation:
      'Rani Lakshmibai of Jhansi was a key leader in the 1857 rebellion against British rule.',
  },
  {
    id: 7,
    question: 'Who introduced the concept of Miri-Piri in Sikhism?',
    options: ['Guru Nanak', 'Guru Gobind Singh', 'Guru Hargobind', 'Guru Arjan Dev'],
    correct: 2,
    explanation:
      'Guru Hargobind introduced Miri-Piri, representing spiritual and temporal authority.',
  },
  {
    id: 8,
    question: 'Which Maratha Peshwa was undefeated in battle?',
    options: ['Balaji Vishwanath', 'Bajirao I', 'Madhavrao I', 'Nanasaheb Peshwa'],
    correct: 1,
    explanation:
      'Bajirao I was a legendary Peshwa who remained undefeated throughout his military career.',
  },
  {
    id: 9,
    question: 'Who founded the Maratha Empire?',
    options: ['Shambhaji Maharaj', 'Bajirao I', 'Shivaji Maharaj', 'Rajaram'],
    correct: 2,
    explanation: 'Chhatrapati Shivaji Maharaj founded the Maratha Empire in 1674.',
  },
  {
    id: 10,
    question: 'Which king fought Alexander the Great at the Battle of Hydaspes?',
    options: ['Porus', 'Chandragupta', 'Dhana Nanda', 'Ambhi'],
    correct: 0,
    explanation:
      'King Porus fought valiantly against Alexander the Great at the Battle of Hydaspes in 326 BCE.',
  },
];

const QuizPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [answers, setAnswers] = useState([]);

  const handleAnswerSelect = (index) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === quizQuestions[currentQuestion].correct;
    if (isCorrect) {
      setScore(score + 1);
    }

    setAnswers([...answers, { question: currentQuestion, correct: isCorrect }]);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizComplete(false);
    setAnswers([]);
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) return '🏆 Perfect! You are a history master!';
    if (percentage >= 80) return '🌟 Excellent! You know your history well!';
    if (percentage >= 60) return '👍 Good job! Keep learning!';
    if (percentage >= 40) return '📚 Not bad! Study more to improve!';
    return '💪 Keep trying! History is fascinating!';
  };

  if (quizComplete) {
    return (
      <div className="quiz-page">
        <LanguageSwitcher />
        <button className="back-button" onClick={() => navigate('/')}>
          ← {t('backToHome') || 'Back to Home'}
        </button>

        <div className="quiz-complete">
          <h1 className="quiz-title">{t('quizComplete') || 'Quiz Complete!'}</h1>
          <div className="score-card">
            <div className="score-circle">
              <span className="score-number">{score}</span>
              <span className="score-total">/ {quizQuestions.length}</span>
            </div>
            <p className="score-message">{getScoreMessage()}</p>
            <p className="score-percentage">
              {t('yourScore') || 'Your Score'}: {((score / quizQuestions.length) * 100).toFixed(0)}%
            </p>
          </div>

          <div className="quiz-actions">
            <button className="restart-button" onClick={restartQuiz}>
              🔄 {t('retakeQuiz') || 'Retake Quiz'}
            </button>
            <button className="home-button" onClick={() => navigate('/')}>
              🏠 {t('goHome') || 'Go Home'}
            </button>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div className="quiz-page">
      <LanguageSwitcher />
      <button className="back-button" onClick={() => navigate('/')}>
        ← {t('backToHome') || 'Back to Home'}
      </button>

      <h1 className="quiz-title">{t('testYourKnowledge') || 'Test Your Knowledge'}</h1>

      <div className="quiz-container">
        <div className="quiz-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
              }}
            />
          </div>
          <p className="progress-text">
            {t('question') || 'Question'} {currentQuestion + 1} / {quizQuestions.length}
          </p>
        </div>

        <div className="question-card">
          <h2 className="question-text">{question.question}</h2>

          <div className="options-container">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`option-button ${selectedAnswer === index ? 'selected' : ''} ${
                  showExplanation && index === question.correct ? 'correct' : ''
                } ${
                  showExplanation && selectedAnswer === index && index !== question.correct
                    ? 'incorrect'
                    : ''
                }`}
                onClick={() => handleAnswerSelect(index)}
                disabled={showExplanation}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          {showExplanation && (
            <div className="explanation-box">
              <h3>{selectedAnswer === question.correct ? '✅ Correct!' : '❌ Incorrect'}</h3>
              <p>{question.explanation}</p>
            </div>
          )}

          <div className="quiz-actions">
            {!showExplanation ? (
              <button
                className="submit-button"
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
              >
                {t('submitAnswer') || 'Submit Answer'}
              </button>
            ) : (
              <button className="next-button" onClick={handleNextQuestion}>
                {currentQuestion < quizQuestions.length - 1
                  ? t('nextQuestion') || 'Next Question'
                  : t('finishQuiz') || 'Finish Quiz'}{' '}
                →
              </button>
            )}
          </div>
        </div>

        <div className="score-display">
          {t('currentScore') || 'Score'}: {score} / {currentQuestion + 1}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default QuizPage;

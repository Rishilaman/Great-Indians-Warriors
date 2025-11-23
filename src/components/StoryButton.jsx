import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const StoryButton = ({ text }) => {
  const { i18n } = useTranslation();
  const [voices, setVoices] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const loadVoices = () => {
      const loadedVoices = window.speechSynthesis.getVoices();
      if (loadedVoices.length > 0) {
        setVoices(loadedVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = () => {
          setVoices(window.speechSynthesis.getVoices());
        };
      }
    };
    loadVoices();
  }, []);

  const speak = () => {
    if (!window.speechSynthesis) {
      alert('Speech synthesis not supported');
      return;
    }

    window.speechSynthesis.cancel(); // stop any current speech

    const utterance = new SpeechSynthesisUtterance(text);
    const langCode = i18n.language === 'hi' ? 'hi-IN' : 'en-US';
    utterance.lang = langCode;

    const selectedVoice = voices.find((v) => v.lang === langCode);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onend = () => setIsSpeaking(false);

    // 👇 Manually assume speaking started after a short delay
    window.speechSynthesis.speak(utterance);
    setTimeout(() => {
      if (window.speechSynthesis.speaking) {
        setIsSpeaking(true);
      }
    }, 300); // delay enough to trigger most voices
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <div style={{ marginTop: '12px', display: 'flex', gap: '12px' }}>
      <button onClick={speak}>🔊 {i18n.t('readAloud') || 'Listen'}</button>
      {isSpeaking && <button onClick={stop}>⏹ {i18n.t('stop') || 'Stop'}</button>}
    </div>
  );
};

export default StoryButton;

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function AudioReader({ isScrolled }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [voices, setVoices] = useState([]);
  const { i18n } = useTranslation();

  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices; 
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handleAudioToggle = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      window.speechSynthesis.cancel();

      const fullText = document.body.innerText;
      const sentences = fullText.match(/[^.!?]+[.!?]+/g) || [fullText];

      if (sentences.length === 0 || !sentences[0].trim()) {
        console.log("No text found!");
        return;
      }

      const langMap = {
        'en': 'en-IN',
        'hi': 'hi-IN',
        'ta': 'ta-IN',
        'bn': 'bn-IN'
      };
      
      const currentLang = i18n.language;
      const targetLangCode = langMap[currentLang] || 'en-IN';

      let selectedVoice = voices.find(voice => voice.lang === targetLangCode || voice.lang.startsWith(currentLang));
      if (!selectedVoice) {
         selectedVoice = voices.find(voice => voice.name.toLowerCase().includes(currentLang));
      }

      sentences.forEach((sentence, index) => {
        const utterance = new SpeechSynthesisUtterance(sentence.trim());
        utterance.rate = 0.9;
        utterance.lang = targetLangCode;
        
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        if (index === sentences.length - 1) {
          utterance.onend = () => setIsPlaying(false);
        }
        
        window.speechSynthesis.speak(utterance);
      });

      setIsPlaying(true);
    }
  };

  return (
    <button
      onClick={handleAudioToggle}
      title={isPlaying ? "Stop Audio" : "Listen to page"}
      className={`flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border transition-all duration-300
        ${isScrolled 
          ? "border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900" 
          : "border-white/50 text-white hover:bg-white hover:text-black"
        }
        /* YAHAN HAI WOH MAGIC JO CLICK HONE PAR COLOR RAKHEGA */
        ${isPlaying ? (isScrolled ? "bg-gray-900 text-white border-gray-900" : "bg-white text-black border-white") : ""}
      `}
    >
      {isPlaying ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="6" width="12" height="12"></rect>
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path>
        </svg>
      )}
    </button>
  );
}
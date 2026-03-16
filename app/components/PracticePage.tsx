"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { Volume2, Mic, CheckCircle } from "lucide-react";

interface PracticePageProps {
  english: string;
  chinese: string;
  onComplete?: () => void;
}

export default function PracticePage({ english, chinese, onComplete }: PracticePageProps) {
  const [hasPlayed, setHasPlayed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Text to speech using Web Speech API
  const speak = useCallback((text: string) => {
    if (typeof window === "undefined") return;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    utterance.pitch = 1.1;
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => {
      setIsPlaying(false);
      setHasPlayed(true);
    };
    
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }, []);

  // Auto-play on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      speak(english);
    }, 800);
    return () => clearTimeout(timer);
  }, [english, speak]);

  const handleRepeat = () => {
    speak(english);
  };

  const handleCanSayIt = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onComplete?.();
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 py-8">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-amber-700 mb-8"
      >
        Time to Practice! 🎯
      </motion.h2>

      {/* Sentence Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-3xl bg-gradient-to-br from-yellow-50 via-pink-50 to-blue-50 
                   rounded-3xl p-8 shadow-xl border-4 border-white mb-8"
      >
        {/* English */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-4xl font-bold text-amber-800 text-center mb-4 leading-relaxed"
        >
          {english}
        </motion.p>
        
        {/* Chinese */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-amber-600/70 text-center"
        >
          {chinese}
        </motion.p>

        {/* Playing indicator */}
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center mt-6"
          >
            <span className="text-2xl mr-2">🔊</span>
            <span className="text-amber-600 font-semibold">Playing...</span>
          </motion.div>
        )}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col md:flex-row gap-6"
      >
        {/* Repeat Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRepeat}
          disabled={isPlaying}
          className="flex items-center gap-3 px-8 py-4 bg-blue-500 hover:bg-blue-600 
                     disabled:bg-blue-300 text-white rounded-2xl font-bold text-xl
                     shadow-lg transition-colors duration-200 min-w-[200px]"
        >
          <Volume2 className="w-6 h-6" />
          <span>Repeat</span>
        </motion.button>

        {/* I Can Say It Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCanSayIt}
          className="flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 
                     text-white rounded-2xl font-bold text-xl
                     shadow-lg transition-colors duration-200 min-w-[200px]"
        >
          <CheckCircle className="w-6 h-6" />
          <span>I Can Say It!</span>
        </motion.button>
      </motion.div>

      {/* Success Animation */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center bg-black/30 z-50"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white rounded-3xl p-12 shadow-2xl text-center"
          >
            <div className="text-8xl mb-4">🎉</div>
            <h3 className="text-3xl font-bold text-green-600 mb-2">Excellent!</h3>
            <p className="text-xl text-amber-700">You did it!</p>
          </motion.div>
        </motion.div>
      )}

      {/* Hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-amber-600/60 text-lg"
      >
        Listen carefully and try to say it out loud! 🗣️
      </motion.p>
    </div>
  );
}

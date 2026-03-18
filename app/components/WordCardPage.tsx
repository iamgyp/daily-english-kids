"use client";

import { motion } from "framer-motion";

interface Keyword {
  word: string;
  emoji: string;
}

interface WordCardPageProps {
  keywords: Keyword[];
  onCardClick?: (word: string, day: number, sentenceId: number) => void;
  day: number;
  sentenceId: number;
}

export default function WordCardPage({ keywords, onCardClick, day, sentenceId }: WordCardPageProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 py-12">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-amber-700 mb-12"
      >
        Learn New Words! 📚
      </motion.h2>
      
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl items-center justify-center">
        {keywords.map((keyword, index) => (
          <motion.div
            key={keyword.word}
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCardClick?.(keyword.word, day, sentenceId)}
            className="relative w-full md:w-72 h-80 bg-gradient-to-br from-yellow-100 via-pink-50 to-blue-100 
                       rounded-3xl shadow-xl border-4 border-white cursor-pointer
                       flex flex-col items-center justify-center p-6
                       hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Decorative circles */}
            <div className="absolute top-4 left-4 w-8 h-8 bg-yellow-300 rounded-full opacity-60" />
            <div className="absolute bottom-4 right-4 w-6 h-6 bg-pink-300 rounded-full opacity-60" />
            <div className="absolute top-1/2 right-6 w-4 h-4 bg-blue-300 rounded-full opacity-60" />
            
            {/* Emoji */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
              className="text-8xl mb-6"
            >
              {keyword.emoji}
            </motion.div>
            
            {/* Word */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.2 + 0.5 }}
              className="text-3xl md:text-4xl font-bold text-amber-800 text-center"
            >
              {keyword.word}
            </motion.div>
            
            {/* Tap hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-4 text-sm text-amber-600/60"
            >
              Tap to hear! 🔊
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

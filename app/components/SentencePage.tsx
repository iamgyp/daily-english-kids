"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface SentencePageProps {
  english: string;
  chinese: string;
  imagePrompt?: string;
  sentenceId: number;
  day: number;
}

export default function SentencePage({ 
  english, 
  chinese, 
  sentenceId,
  day 
}: SentencePageProps) {
  // Use placeholder images - in production these would be generated
  const imageUrl = `/images/day-${String(day).padStart(3, '0')}-sentence-${sentenceId}.png`;
  
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 py-8">
      {/* Image Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-2xl aspect-[4/3] mb-8 rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 via-pink-100 to-blue-200 flex items-center justify-center">
          {/* Placeholder illustration */}
          <div className="text-center p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="text-9xl mb-4"
            >
              {day === 1 ? ["🌅", "🌞", "😊", "⚡", "🌈"][sentenceId - 1] : ["🥞", "🧼", "😋", "🙏", "😊"][sentenceId - 1]}
            </motion.div>
            <p className="text-amber-700/60 text-lg">Illustration</p>
          </div>
        </div>
        
        {/* Decorative frame */}
        <div className="absolute inset-0 border-8 border-white/30 rounded-3xl pointer-events-none" />
        <div className="absolute top-4 left-4 w-6 h-6 bg-yellow-400 rounded-full opacity-80" />
        <div className="absolute top-4 right-4 w-6 h-6 bg-pink-400 rounded-full opacity-80" />
        <div className="absolute bottom-4 left-4 w-6 h-6 bg-blue-400 rounded-full opacity-80" />
        <div className="absolute bottom-4 right-4 w-6 h-6 bg-green-400 rounded-full opacity-80" />
      </motion.div>
      
      {/* Sentence Display */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-3xl text-center"
      >
        {/* English Sentence */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 mb-4 shadow-lg border-2 border-amber-200">
          <p className="text-2xl md:text-4xl font-bold text-amber-800 leading-relaxed">
            {english}
          </p>
        </div>
        
        {/* Chinese Translation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-amber-600/80"
        >
          {chinese}
        </motion.div>
      </motion.div>
    </div>
  );
}

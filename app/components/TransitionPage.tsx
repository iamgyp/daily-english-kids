"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface TransitionPageProps {
  encouragements: string[];
  onContinue?: () => void;
  isLastSentence?: boolean;
}

export default function TransitionPage({ 
  encouragements, 
  onContinue,
  isLastSentence = false 
}: TransitionPageProps) {
  const [message, setMessage] = useState("");
  
  useEffect(() => {
    // Pick a random encouragement
    const randomIndex = Math.floor(Math.random() * encouragements.length);
    setMessage(encouragements[randomIndex]);
  }, [encouragements]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 py-8">
      {/* Celebration Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              y: "100%",
              x: `${Math.random() * 100}%`,
              rotate: Math.random() * 360 
            }}
            animate={{ 
              opacity: [0, 1, 0],
              y: "-20%",
              rotate: Math.random() * 720
            }}
            transition={{ 
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              repeatDelay: Math.random() * 2
            }}
            className="absolute text-4xl"
          >
            {["⭐", "🌟", "✨", "🎈", "🎉", "💖", "🌈", "🎊"][Math.floor(Math.random() * 8)]}
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center"
      >
        {/* Stars decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute -top-16 -left-16 text-6xl"
        >
          ✨
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute -top-12 -right-20 text-5xl"
        >
          🌟
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="absolute -bottom-8 -left-20 text-5xl"
        >
          ⭐
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="absolute -bottom-12 -right-16 text-6xl"
        >
          ✨
        </motion.div>

        {/* Trophy/Character */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-9xl mb-8"
        >
          🏆
        </motion.div>

        {/* Encouragement Message */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl md:text-5xl font-bold text-amber-700 mb-4"
        >
          {message}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-2xl text-amber-600/70 mb-12"
        >
          {isLastSentence ? "You've completed all sentences!" : "Ready for the next one?"}
        </motion.p>

        {/* Continue Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          className="px-12 py-5 bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 
                     hover:from-yellow-500 hover:via-pink-500 hover:to-blue-500
                     text-white text-2xl font-bold rounded-3xl shadow-xl
                     transition-all duration-200"
        >
          {isLastSentence ? "Finish! 🎉" : "Continue →"}
        </motion.button>
      </motion.div>
    </div>
  );
}

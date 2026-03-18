"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import SwipeContainer from "./components/SwipeContainer";
import WordCardPage from "./components/WordCardPage";
import SentencePage from "./components/SentencePage";
import PracticePage from "./components/PracticePage";
import TransitionPage from "./components/TransitionPage";
import day001Data from "../data/day-001.json";
import day002Data from "../data/day-002.json";

// Types
interface Keyword {
  word: string;
  emoji: string;
}

interface Sentence {
  id: number;
  english: string;
  chinese: string;
  keywords: Keyword[];
  imagePrompt: string;
}

interface DayData {
  day: number;
  theme: string;
  emoji: string;
  sentences: Sentence[];
  encouragements: string[];
}

interface PageConfig {
  type: "word" | "sentence" | "practice" | "transition";
  sentenceIndex: number;
  data?: Sentence;
}

// Combine all day data
const allDaysData: DayData[] = [day001Data as DayData, day002Data as DayData];

export default function Home() {
  const [currentDay, setCurrentDay] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pages, setPages] = useState<PageConfig[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  // Generate pages for current day
  useEffect(() => {
    const dayData = allDaysData[currentDay];
    const newPages: PageConfig[] = [];

    dayData.sentences.forEach((sentence, index) => {
      // Word cards page (2 keywords)
      newPages.push({
        type: "word",
        sentenceIndex: index,
        data: sentence,
      });

      // Full sentence page
      newPages.push({
        type: "sentence",
        sentenceIndex: index,
        data: sentence,
      });

      // Practice page
      newPages.push({
        type: "practice",
        sentenceIndex: index,
        data: sentence,
      });

      // Transition page (except for last sentence)
      newPages.push({
        type: "transition",
        sentenceIndex: index,
      });
    });

    setPages(newPages);
    setCurrentPage(0);
  }, [currentDay]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handlePracticeComplete = useCallback(() => {
    // Move to next page after practice
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  }, [currentPage, pages.length]);

  const handleTransitionContinue = useCallback(() => {
    // Check if this is the last transition of the last day
    const dayData = allDaysData[currentDay];
    const isLastSentence = pages[currentPage]?.sentenceIndex === dayData.sentences.length - 1;
    
    if (isLastSentence) {
      if (currentDay < allDaysData.length - 1) {
        // Move to next day
        setCurrentDay(currentDay + 1);
      } else {
        // All days completed
        setIsCompleted(true);
      }
    } else {
      // Move to next page
      if (currentPage < pages.length - 1) {
        setCurrentPage(currentPage + 1);
      }
    }
  }, [currentPage, currentDay, pages]);

  const handleWordClick = useCallback((word: string, day: number, sentenceId: number) => {
    // Play pre-generated audio file
    if (typeof window !== "undefined") {
      const audio = new Audio(`/audio/day-${String(day).padStart(3, '0')}-sentence-${sentenceId}-word-${word.toLowerCase().replace(/\s+/g, '-')}.mp3`);
      audio.play().catch(() => {
        // Fallback to speech synthesis if audio file not found
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = "en-US";
        utterance.rate = 0.7;
        utterance.pitch = 1.2;
        window.speechSynthesis.speak(utterance);
      });
    }
  }, []);

  const handleRestart = useCallback(() => {
    setCurrentDay(0);
    setCurrentPage(0);
    setIsCompleted(false);
  }, []);

  const currentDayData = allDaysData[currentDay];
  const currentPageConfig = pages[currentPage];

  // Render completion screen
  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-blue-100 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl text-center max-w-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-9xl mb-6"
          >
            🎉
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-amber-700 mb-4">
            Congratulations!
          </h1>
          <p className="text-2xl text-amber-600 mb-8">
            You&apos;ve completed all the lessons! 🌟
          </p>
          <p className="text-xl text-amber-500/70 mb-12">
            You&apos;re an English Super Star! ⭐⭐⭐
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRestart}
            className="px-12 py-5 bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 
                       hover:from-yellow-500 hover:via-pink-500 hover:to-blue-500
                       text-white text-2xl font-bold rounded-3xl shadow-xl
                       transition-all duration-200"
          >
            Start Again 🚀
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // Render current page
  const renderPage = () => {
    if (!currentPageConfig) return null;

    const { type, data } = currentPageConfig;
    const isLastSentence = currentPageConfig.sentenceIndex === currentDayData.sentences.length - 1;

    switch (type) {
      case "word":
        return data ? (
          <WordCardPage
            keywords={data.keywords}
            onCardClick={handleWordClick}
            day={currentDayData.day}
            sentenceId={data.id}
          />
        ) : null;

      case "sentence":
        return data ? (
          <SentencePage
            english={data.english}
            chinese={data.chinese}
            imagePrompt={data.imagePrompt}
            sentenceId={data.id}
            day={currentDayData.day}
          />
        ) : null;

      case "practice":
        return data ? (
          <PracticePage
            english={data.english}
            chinese={data.chinese}
            onComplete={handlePracticeComplete}
          />
        ) : null;

      case "transition":
        return (
          <TransitionPage
            encouragements={currentDayData.encouragements}
            onContinue={handleTransitionContinue}
            isLastSentence={isLastSentence}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-blue-50 overflow-hidden">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-30 bg-white/80 backdrop-blur-md shadow-sm"
      >
        <div className="flex items-center justify-between px-6 py-4">
          {/* Day Info */}
          <div className="flex items-center gap-3">
            <span className="text-3xl">{currentDayData.emoji}</span>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-amber-700">
                Day {currentDayData.day}
              </h1>
              <p className="text-sm text-amber-600/70">{currentDayData.theme}</p>
            </div>
            {/* Day Switcher */}
            <div className="flex items-center gap-1 ml-2">
              {allDaysData.map((day, index) => (
                <button
                  key={day.day}
                  onClick={() => {
                    setCurrentDay(index);
                    setCurrentPage(0);
                  }}
                  className={`w-8 h-8 rounded-full text-sm font-bold transition-all duration-200 ${
                    currentDay === index
                      ? "bg-amber-500 text-white shadow-md"
                      : "bg-amber-100 text-amber-600 hover:bg-amber-200"
                  }`}
                >
                  {day.day}
                </button>
              ))}
            </div>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-amber-600/70">
              {currentPageConfig?.sentenceIndex !== undefined
                ? `Sentence ${currentPageConfig.sentenceIndex + 1}/${currentDayData.sentences.length}`
                : ""}
            </span>
            <div className="w-24 h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full"
                initial={{ width: 0 }}
                animate={{
                  width: `${
                    currentPageConfig?.sentenceIndex !== undefined
                      ? ((currentPageConfig.sentenceIndex + 1) /
                          currentDayData.sentences.length) *
                        100
                      : 0
                  }%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="h-screen pt-20 pb-6">
        <SwipeContainer
          currentPage={currentPage}
          totalPages={pages.length}
          onPageChange={handlePageChange}
        >
          {renderPage()}
        </SwipeContainer>
      </main>
    </div>
  );
}
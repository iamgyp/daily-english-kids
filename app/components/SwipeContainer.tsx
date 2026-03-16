"use client";

import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SwipeContainerProps {
  children: React.ReactNode;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export default function SwipeContainer({
  children,
  currentPage,
  totalPages,
  onPageChange,
  onSwipeLeft,
  onSwipeRight,
}: SwipeContainerProps) {
  const [direction, setDirection] = useState(0);

  const handleDragEnd = useCallback(
    (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = 50;
      if (info.offset.x > threshold && currentPage > 0) {
        setDirection(-1);
        onSwipeRight?.();
        onPageChange(currentPage - 1);
      } else if (info.offset.x < -threshold && currentPage < totalPages - 1) {
        setDirection(1);
        onSwipeLeft?.();
        onPageChange(currentPage + 1);
      }
    },
    [currentPage, totalPages, onPageChange, onSwipeLeft, onSwipeRight]
  );

  const handlePrev = () => {
    if (currentPage > 0) {
      setDirection(-1);
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setDirection(1);
      onPageChange(currentPage + 1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Page Content */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentPage}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
            scale: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 pointer-events-none z-20">
        {/* Previous Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePrev}
          disabled={currentPage === 0}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg
                      pointer-events-auto transition-all duration-200
                      ${currentPage === 0 
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                        : "bg-white/90 text-amber-600 hover:bg-white hover:shadow-xl"}`}
        >
          <ChevronLeft className="w-8 h-8" />
        </motion.button>

        {/* Next Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleNext}
          disabled={currentPage === totalPages - 1}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg
                      pointer-events-auto transition-all duration-200
                      ${currentPage === totalPages - 1 
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                        : "bg-white/90 text-amber-600 hover:bg-white hover:shadow-xl"}`}
        >
          <ChevronRight className="w-8 h-8" />
        </motion.button>
      </div>

      {/* Page Indicator */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
        {Array.from({ length: totalPages }).map((_, index) => (
          <motion.div
            key={index}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentPage
                ? "w-8 bg-amber-500"
                : "w-3 bg-amber-300/50"
            }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>

      {/* Swipe Hint */}
      {currentPage === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-20 left-0 right-0 text-center pointer-events-none"
        >
          <p className="text-amber-600/60 text-lg">
            👆 Swipe to navigate
          </p>
        </motion.div>
      )}
    </div>
  );
}

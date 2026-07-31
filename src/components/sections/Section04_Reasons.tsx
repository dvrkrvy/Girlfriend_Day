"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronLeft, ChevronRight, Shuffle, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/config";
import { useRelationship } from "@/app/page";

export const Section04_Reasons: React.FC = () => {
  const { isOfficial } = useRelationship();
  const [currentIndex, setCurrentIndex] = useState(0);
  const reasons = siteConfig.reasons;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reasons.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reasons.length) % reasons.length);
  };

  const handleRandom = () => {
    const randomIndex = Math.floor(Math.random() * reasons.length);
    setCurrentIndex(randomIndex);
  };

  const getReasonText = (text: string) => {
    if (!isOfficial) return text;
    return text.replace(/favorite person/gi, "girlfriend");
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-5 py-16 text-center relative z-10">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-1"
        >
          <span className="text-pink-300 font-outfit text-xs tracking-widest uppercase font-semibold">
            interactive card deck
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            30 things I love about you. <Sparkles className="w-6 h-6 inline-block text-amber-300 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Reason Display Card */}
        <div className="w-full relative min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full rounded-3xl p-7 bg-slate-900/85 backdrop-blur-xl border border-pink-500/30 shadow-2xl shadow-pink-950/60 flex flex-col items-center justify-between text-center gap-6 min-h-[260px]"
            >
              {/* Counter Badge */}
              <div className="flex items-center justify-between w-full">
                <span className="px-3.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold font-mono border border-pink-500/30 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
                  REASON {String(currentIndex + 1).padStart(2, "0")} / {reasons.length}
                </span>

                <button
                  onClick={handleRandom}
                  className="p-1.5 rounded-full bg-white/10 text-pink-300 hover:bg-white/20 transition-all text-xs flex items-center gap-1 px-2"
                  title="Random reason"
                >
                  <Shuffle className="w-3.5 h-3.5" /> Random
                </button>
              </div>

              {/* Reason Content */}
              <p className="text-xl font-semibold text-white font-outfit leading-relaxed my-auto">
                “{getReasonText(reasons[currentIndex])}”
              </p>

              {/* Progress dots bar */}
              <div className="w-full flex items-center justify-center gap-1 flex-wrap px-2">
                {reasons.slice(0, 15).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === currentIndex % 15 ? "w-5 bg-pink-400" : "w-1.5 bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Stepper Navigation Buttons */}
        <div className="w-full flex items-center justify-between gap-3">
          <motion.button
            onClick={handlePrev}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-white text-xs font-bold font-outfit flex items-center justify-center gap-2 backdrop-blur-md"
          >
            <ChevronLeft className="w-4 h-4" /> PREV
          </motion.button>

          <motion.button
            onClick={handleNext}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold font-outfit flex items-center justify-center gap-2 shadow-lg shadow-pink-500/30 border border-pink-400/30"
          >
            NEXT <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

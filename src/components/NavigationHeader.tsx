"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/config";

interface NavigationHeaderProps {
  currentSection: number;
  totalSections?: number;
  onSelectSection: (index: number) => void;
}

const sectionTitles = [
  "Opening",
  "Us",
  "Meet The Girl",
  "Girlfriend Quiz",
  "30 Things",
  "Boyfriend Dispenser",
  "Open When",
  "Her Scrapbook",
  "Bucket List",
  "Achievements",
  "When You Need Me",
  "The Serious Part",
  "Finale ❤️"
];

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  currentSection,
  totalSections = 12,
  onSelectSection,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const progressPercent = Math.min(100, Math.round((currentSection / totalSections) * 100));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 pb-2 flex flex-col items-center pointer-events-none">
      <div className="w-full max-w-md flex items-center justify-between pointer-events-auto">
        {/* Heart Counter Badge */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-pink-500/30 text-xs font-medium text-pink-200 shadow-lg shadow-pink-950/40 hover:border-pink-400 transition-all"
          whileTap={{ scale: 0.95 }}
        >
          <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 animate-heart-pulse" />
          <span className="font-outfit tracking-wider font-semibold text-pink-100">
            {String(currentSection).padStart(2, "0")} / {String(totalSections).padStart(2, "0")}
          </span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </motion.button>

        {/* Current Section Title pill */}
        <div className="px-3 py-1 rounded-full bg-slate-900/70 backdrop-blur-md border border-white/10 text-[11px] font-medium text-slate-300 shadow-md">
          {sectionTitles[currentSection] || `Chapter ${currentSection}`}
        </div>
      </div>

      {/* Progress Line Bar */}
      <div className="w-full max-w-md mt-2 h-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm pointer-events-auto">
        <motion.div
          className="h-full bg-gradient-to-r from-pink-500 via-purple-400 to-rose-400 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Section Quick Jump Drawer / Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md mt-2 p-3 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-pink-500/20 shadow-2xl shadow-black/80 pointer-events-auto max-h-[70vh] overflow-y-auto no-scrollbar"
          >
            <div className="text-center text-xs font-semibold text-pink-300/80 mb-2 font-outfit uppercase tracking-widest">
              Chapters for {siteConfig.girlfriendName}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {sectionTitles.map((title, idx) => {
                const isActive = currentSection === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectSection(idx);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs transition-all ${
                      isActive
                        ? "bg-pink-500/25 border border-pink-500/50 text-pink-100 font-semibold"
                        : "bg-white/5 hover:bg-white/10 text-slate-300 border border-transparent"
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isActive ? "bg-pink-500 text-white" : "bg-white/10 text-slate-400"
                    }`}>
                      {idx}
                    </span>
                    <span className="truncate">{title}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

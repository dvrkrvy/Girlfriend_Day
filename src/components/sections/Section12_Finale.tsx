"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, RotateCcw, PartyPopper, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";
import { siteConfig } from "@/data/config";
import { useRelationship } from "@/app/page";

interface Section12Props {
  onRestart: () => void;
}

export const Section12_Finale: React.FC<Section12Props> = ({ onRestart }) => {
  const { setIsOfficial } = useRelationship();
  const [showQuestion, setShowQuestion] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#ff7597", "#f472b6", "#e879f9", "#fbbf24", "#ffffff"],
    });
  };

  const handleAccept = () => {
    setIsAccepted(true);
    setIsOfficial(true); // Update global state
    triggerConfetti();
    setTimeout(triggerConfetti, 500);
    
    // Log that she said YES!
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: "Said YES to the proposal!", details: { name: siteConfig.girlfriendName } })
    }).catch(() => {});
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-20 text-center relative z-10">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        {!showQuestion ? (
          /* Intro Teaser */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-4"
          >
            <span className="px-3.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-mono font-bold border border-pink-500/30">
              12 / 12 • FINAL CHAPTER
            </span>

            <h2 className="text-4xl font-extrabold text-white font-outfit">
              you made it. 🎉
            </h2>

            <p className="text-base text-pink-200/90 font-outfit">
              and now for the only question that matters...
            </p>

            <button
              onClick={() => setShowQuestion(true)}
              className="mt-4 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-outfit font-bold text-base shadow-xl shadow-pink-500/40 border border-pink-300/40"
            >
              REVEAL QUESTION ❤️
            </button>
          </motion.div>
        ) : !isAccepted ? (
          /* Proposal Question Card */
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full rounded-3xl p-7 bg-slate-900/90 backdrop-blur-2xl border-2 border-pink-400/50 shadow-2xl shadow-pink-950/80 flex flex-col items-center gap-6 text-center"
          >
            <div className="p-3.5 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-300">
              <Heart className="w-10 h-10 fill-pink-500 text-pink-500 animate-heart-pulse" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-pink-300 font-mono tracking-widest uppercase">
                {siteConfig.finalMessage.subheadline}
              </span>

              <h1 className="text-2xl font-black text-white font-outfit tracking-tight leading-snug">
                {siteConfig.girlfriendName},
              </h1>

              <h2 className="text-3xl font-black shimmer-text font-outfit leading-tight pt-1">
                {siteConfig.finalMessage.question}
              </h2>
            </div>

            {/* Interactive Acceptance Buttons */}
            <div className="w-full space-y-3 pt-2">
              <motion.button
                onClick={handleAccept}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-outfit font-extrabold text-base shadow-xl shadow-pink-500/40 border border-pink-300/40 flex items-center justify-center gap-2"
              >
                <span>{siteConfig.finalMessage.yesButtonText}</span>
              </motion.button>

              <motion.button
                onClick={handleAccept}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 text-white font-outfit font-extrabold text-base shadow-xl shadow-purple-500/40 border border-purple-300/40 flex items-center justify-center gap-2"
              >
                <span>{siteConfig.finalMessage.definitelyYesButtonText}</span>
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* Accepted Celebration State */
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full rounded-3xl p-8 bg-slate-900/95 backdrop-blur-2xl border-2 border-pink-400/60 shadow-2xl shadow-pink-950/80 flex flex-col items-center gap-6 text-center"
          >
            <div className="p-4 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-300">
              <PartyPopper className="w-12 h-12 animate-bounce" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono border border-emerald-500/30 flex items-center gap-1.5 justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> STATUS: OFFICIAL AGAIN ❤️
              </span>

              <h2 className="text-3xl font-black text-white font-outfit tracking-tight pt-2">
                HAPPY GIRLFRIEND DAY, {siteConfig.girlfriendName.toUpperCase()}! 🎉
              </h2>
            </div>

            <div className="p-4 rounded-2xl bg-pink-500/10 border border-pink-500/20 text-sm font-semibold text-pink-100 font-outfit space-y-1 w-full flex flex-col gap-3">
              <p className="text-base text-pink-200">
                {siteConfig.finalMessage.acceptedMessage}
              </p>
              
              <div className="p-3 bg-pink-900/40 rounded-xl border border-pink-400/30">
                <p className="text-xs text-pink-300 font-medium font-sans">
                  P.S. Scroll back up and check everywhere it said &quot;favorite person&quot;. It might have changed to something else... 😉
                </p>
              </div>
            </div>

            <div className="w-full pt-2 flex flex-col gap-2">
              <motion.button
                onClick={triggerConfetti}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-2xl bg-pink-500/20 hover:bg-pink-500/30 text-pink-200 border border-pink-500/40 font-outfit font-bold text-xs flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-300" /> MORE CONFETTI 🎉
              </motion.button>

              <motion.button
                onClick={onRestart}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-outfit font-bold text-xs border border-white/10 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> START AGAIN ↻
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

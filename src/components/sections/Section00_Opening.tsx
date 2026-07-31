"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Heart } from "lucide-react";
import { siteConfig } from "@/data/config";

interface Section00Props {
  onStart: () => void;
}

export const Section00_Opening: React.FC<Section00Props> = ({ onStart }) => {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm flex flex-col items-center gap-6"
      >
        {/* Floating Heart Badge */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-300 text-xs font-semibold tracking-wider flex items-center gap-2 backdrop-blur-md shadow-lg shadow-pink-950/30"
        >
          <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400 animate-heart-pulse" />
          <span>GIRLFRIEND DAY SPECIAL</span>
          <Sparkles className="w-3.5 h-3.5 text-pink-300" />
        </motion.div>

        {/* Hero Copy */}
        <div className="space-y-3">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl font-extrabold tracking-tight text-white font-outfit"
          >
            hi baby <span className="text-pink-400 inline-block animate-pulse">♡</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl font-medium text-pink-100/90 font-outfit"
          >
            I made you something.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-sm font-normal text-slate-300/80 font-sans max-w-[260px] mx-auto leading-relaxed"
          >
            And yes, you have to go through the whole thing.
          </motion.p>
        </div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="w-full pt-4"
        >
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-outfit font-bold text-lg shadow-xl shadow-pink-500/35 border border-pink-300/40 flex items-center justify-center gap-3 group transition-all"
          >
            <span>START</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Subtle hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="text-[11px] text-pink-200/60 uppercase tracking-widest pt-4"
        >
          scroll down or tap start to begin
        </motion.p>
      </motion.div>
    </section>
  );
};

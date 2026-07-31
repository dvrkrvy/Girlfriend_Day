"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Star, Shield, Heart, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/config";
import { useRelationship } from "@/app/page";

export const Section09_Achievements: React.FC = () => {
  const { isOfficial } = useRelationship();
  const achievements = siteConfig.achievements;

  const getText = (text: string) => {
    if (!isOfficial) return text;
    return text.replace(/favorite person/gi, "girlfriend");
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-5 py-16 text-center relative z-10">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-1"
        >
          <span className="text-pink-300 font-outfit text-xs tracking-widest uppercase font-semibold">
            trophy showcase
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            {isOfficial ? "girlfriend" : "favorite person"} achievements. <Trophy className="w-6 h-6 inline-block text-amber-300 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 gap-3 w-full">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-4 rounded-2xl bg-slate-900/85 backdrop-blur-xl border border-pink-500/30 shadow-xl flex items-center gap-3.5 text-left relative overflow-hidden"
            >
              {/* Icon Badge */}
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 via-pink-500/20 to-purple-500/20 border border-amber-300/40 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                {ach.icon}
              </div>

              {/* Info */}
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white font-outfit">
                    {getText(ach.title)}
                  </h3>
                  <span className="text-[9px] font-mono font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/30">
                    {ach.rarity}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 font-sans leading-snug">
                  {getText(ach.description)}
                </p>
                <p className="text-[10px] text-pink-300/80 font-mono pt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Unlocked: {ach.unlockedDate}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Level Indicator Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full rounded-3xl p-5 bg-gradient-to-r from-pink-500/20 via-purple-600/20 to-pink-500/20 backdrop-blur-xl border border-pink-400/40 text-center space-y-3 shadow-2xl"
        >
          <div className="text-xs uppercase tracking-widest text-pink-300 font-bold font-outfit">
            CURRENT RELATIONSHIP {isOfficial ? "LEVEL" : "STATUS"}
          </div>

          <div className="text-2xl font-black text-white font-outfit tracking-tight flex items-center justify-center gap-2">
            {isOfficial ? "GIRLFRIEND" : "FAVORITE PERSON"} <Heart className="w-6 h-6 fill-pink-500 text-pink-500 animate-heart-pulse" />
          </div>

          <div className="space-y-1 pt-1">
            <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden p-0.5">
              <motion.div
                className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-300 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: isOfficial ? "100%" : "95%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
            <div className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-widest pt-1">
              {isOfficial ? "★ MAX LEVEL REACHED ★" : "★ LOADING NEXT LEVEL... ★"}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

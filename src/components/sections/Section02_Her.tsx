"use client";

import React from "react";
import { motion } from "framer-motion";
import { Crown, Zap, Heart, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/config";

const stats = [
  { label: "Cuteness", value: "100%", percent: 100, color: "from-pink-500 to-rose-400" },
  { label: "Ability to make me smile", value: "100%", percent: 100, color: "from-pink-400 to-purple-400" },
  { label: "Patience with me", value: "70%", percent: 70, color: "from-purple-400 to-indigo-400" },
  { label: "Being right in arguments", value: "100%", percent: 100, color: "from-rose-400 to-pink-500" },
  { label: "Ability to distract me", value: "100%", percent: 100, color: "from-amber-400 to-pink-400" },
  { label: "My weakness level", value: "∞", percent: 100, color: "from-pink-500 via-rose-400 to-amber-300" },
];

const abilities = [
  "Making bad days better instantly",
  "Being cute without even trying",
  "Talking for hours about anything",
  "Holding my heart completely",
  "Making me miss her 5 seconds after leaving",
  "Simply existing & making life amazing"
];

export const Section02_Her: React.FC = () => {
  const mainGirlfriendPhoto = siteConfig.girlfriendPhotos[0]?.url || siteConfig.couplePhoto;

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
            character profile
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            meet the girl. <Crown className="w-6 h-6 inline-block text-amber-400 fill-amber-400 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* RPG Character Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full rounded-3xl p-5 bg-slate-900/80 backdrop-blur-xl border border-pink-500/30 shadow-2xl shadow-pink-950/50 flex flex-col gap-5 text-left"
        >
          {/* Card Header & Photo */}
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-pink-400/60 shadow-lg shrink-0">
              <img
                src={mainGirlfriendPhoto}
                alt={siteConfig.girlfriendName}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 inset-x-0 bg-pink-500/90 text-[9px] text-center font-bold text-white uppercase py-0.5">
                LVL MAX
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold text-white font-outfit flex items-center gap-1.5">
                {siteConfig.girlfriendName}
                <Sparkles className="w-4 h-4 text-amber-300" />
              </h3>

              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                <span className="px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40">
                  CLASS: Favorite Human
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  RARITY: One in a Million 🌟
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  STATUS: Almost Taken 💖
                </span>
              </div>
            </div>
          </div>

          <hr className="border-white/10" />

          {/* Animated Statistics */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-pink-300 uppercase tracking-wider font-outfit flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> Stats & Attributes
            </h4>

            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-slate-200">
                  <span>{stat.label}</span>
                  <span className="font-bold text-pink-300 font-mono">{stat.value}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${stat.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + idx * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <hr className="border-white/10" />

          {/* Special Abilities */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-pink-300 uppercase tracking-wider font-outfit flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Special Passive Abilities
            </h4>

            <div className="grid grid-cols-1 gap-1.5 pt-1">
              {abilities.map((ability, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 p-2 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span>{ability}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

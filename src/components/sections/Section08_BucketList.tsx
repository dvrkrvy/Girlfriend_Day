"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Square, Sparkles, Heart, Compass } from "lucide-react";
import { siteConfig } from "@/data/config";
import { BucketListItem } from "@/types/config";

const categories: Array<"All" | "Dates" | "Places" | "Food" | "Random things" | "Someday"> = [
  "All",
  "Dates",
  "Places",
  "Food",
  "Random things",
  "Someday"
];

export const Section08_BucketList: React.FC = () => {
  const [items, setItems] = useState<BucketListItem[]>(siteConfig.bucketList);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const toggleItem = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const filteredItems = selectedCategory === "All"
    ? items
    : items.filter((item) => item.category === selectedCategory);

  const completedCount = items.filter((i) => i.completed).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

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
            our future adventures
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            things we still have to do. <Compass className="w-6 h-6 inline-block text-pink-400 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Card Container */}
        <div className="w-full rounded-3xl p-5 bg-slate-900/85 backdrop-blur-xl border border-pink-500/30 shadow-2xl shadow-pink-950/60 flex flex-col gap-4 text-left">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-pink-200 font-outfit">
              <span>ADVENTURE PROGRESS</span>
              <span className="font-mono text-pink-400">{completedCount} / {items.length} ({progressPercent}%)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 rounded-full"
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 ${
                  selectedCategory === cat
                    ? "bg-pink-500 text-white shadow-md shadow-pink-500/30"
                    : "bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Checklist Items */}
          <div className="space-y-2 max-h-[340px] overflow-y-auto no-scrollbar pr-1">
            {filteredItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => toggleItem(item.id)}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-3 rounded-2xl border text-left text-xs transition-all flex items-start gap-3 ${
                  item.completed
                    ? "bg-pink-500/15 border-pink-500/40 text-pink-200"
                    : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                }`}
              >
                {item.completed ? (
                  <CheckSquare className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 space-y-0.5">
                  <span className={`block font-medium ${item.completed ? "line-through opacity-70" : ""}`}>
                    {item.title}
                  </span>
                  <span className="text-[10px] text-pink-300/70 font-mono">
                    [{item.category}] {item.notes && `• ${item.notes}`}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

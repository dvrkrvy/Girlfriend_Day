"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Award, RotateCcw, HelpCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/config";

export const Section03_Quiz: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = siteConfig.quizQuestions;
  const currentQ = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null || isSubmitted) return;

    setIsSubmitted(true);
    const isCorrect = selectedOption === currentQ.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    
    // Track the answer
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        action: "Answered Quiz Question", 
        details: { 
          question: currentQ.question, 
          selected: currentQ.options[selectedOption], 
          isCorrect 
        } 
      })
    }).catch(() => {});
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsSubmitted(false);
    setIsCompleted(false);
  };

  // Score scaled to 100
  const finalPercentage = Math.round((score / questions.length) * 100);
  const displayedScore = finalPercentage === 100 ? 100 : Math.max(92, finalPercentage);

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-5 py-16 text-center relative z-10">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-1"
        >
          <span className="text-pink-300 font-outfit text-xs tracking-widest uppercase font-semibold">
            interactive quiz
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            the girlfriend test <HelpCircle className="w-6 h-6 inline-block text-pink-400 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Quiz Card */}
        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.3 }}
              className="w-full rounded-3xl p-5 bg-slate-900/85 backdrop-blur-xl border border-pink-500/30 shadow-2xl shadow-pink-950/60 flex flex-col gap-4 text-left"
            >
              {/* Question Header & Counter */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold font-mono border border-pink-500/30">
                  QUESTION {currentIndex + 1} / {questions.length}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Score: {score}
                </span>
              </div>

              {/* Question Text */}
              <h3 className="text-lg font-bold text-white font-outfit leading-snug pt-1">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-2.5 pt-1">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  const isCorrect = optIdx === currentQ.correctAnswer;
                  
                  let optionStyle = "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10";
                  if (isSubmitted) {
                    if (isCorrect) {
                      optionStyle = "bg-emerald-500/20 border-emerald-500/60 text-emerald-200 font-semibold";
                    } else if (isSelected && !isCorrect) {
                      optionStyle = "bg-rose-500/20 border-rose-500/60 text-rose-200 font-semibold";
                    }
                  } else if (isSelected) {
                    optionStyle = "bg-pink-500/30 border-pink-500/60 text-pink-100 font-semibold shadow-md shadow-pink-950/40";
                  }

                  return (
                    <motion.button
                      key={optIdx}
                      onClick={() => handleSelectOption(optIdx)}
                      disabled={isSubmitted}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-3.5 rounded-2xl border text-left text-xs font-sans transition-all flex items-start gap-3 ${optionStyle}`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                        isSelected ? "bg-pink-500 text-white" : "bg-white/10 text-slate-400"
                      }`}>
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1 leading-snug">{opt}</span>
                      {isSubmitted && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                      {isSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback box */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-2xl text-xs leading-relaxed border ${
                    selectedOption === currentQ.correctAnswer
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                  }`}
                >
                  <p className="font-semibold">
                    {selectedOption === currentQ.correctAnswer ? currentQ.correctFeedback : currentQ.wrongFeedback}
                  </p>
                </motion.div>
              )}

              {/* Action Button */}
              <div className="pt-2">
                {!isSubmitted ? (
                  <button
                    onClick={handleConfirmAnswer}
                    disabled={selectedOption === null}
                    className={`w-full py-3 rounded-2xl font-outfit font-bold text-sm transition-all shadow-lg ${
                      selectedOption !== null
                        ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-pink-500/30"
                        : "bg-white/10 text-slate-500 cursor-not-allowed border border-white/5"
                    }`}
                  >
                    SUBMIT ANSWER
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-outfit font-bold text-sm shadow-lg shadow-pink-500/30"
                  >
                    {currentIndex < questions.length - 1 ? "NEXT QUESTION →" : "SEE FINAL RESULT 🎉"}
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            /* Quiz Completed Result Card */
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full rounded-3xl p-6 bg-slate-900/90 backdrop-blur-xl border border-pink-500/40 shadow-2xl shadow-pink-950/70 flex flex-col items-center gap-5 text-center"
            >
              <div className="p-3 bg-pink-500/20 rounded-full border border-pink-500/40 text-pink-300">
                <Award className="w-10 h-10 animate-bounce" />
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-pink-300 font-bold">
                  OFFICIAL TEST RESULT
                </span>
                <h3 className="text-5xl font-black text-white font-outfit tracking-tight">
                  {displayedScore} <span className="text-2xl text-pink-400 font-normal">/ 100</span>
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-200 leading-relaxed space-y-2">
                <p className="font-bold text-pink-300 text-sm">Congratulations! 🎉</p>
                <p>You have successfully demonstrated adequate girlfriend qualifications.</p>
                <p className="text-pink-200 font-semibold italic">
                  “Unfortunately, you&apos;re still stuck with me.”
                </p>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-pink-200 border border-white/10 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retry Quiz
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

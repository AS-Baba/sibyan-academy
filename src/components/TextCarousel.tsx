"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quotes = [
  {
    text: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
    translation: "Read in the name of your Lord who created.",
    source: "Qur’an 96:1",
    bg: "https://placehold.co/1920x705/004aad/ffffff.png", // blue bg
  },
  {
    text: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    translation:
      "Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise.",
    source: "Hadith – Sahih Muslim",
    bg: "https://placehold.co/1920x705/1a1a1a/ffffff.png", // dark bg
  },
  {
    text: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    translation: "And say, ‘My Lord, increase me in knowledge.’",
    source: "Qur’an 20:114",
    bg: "https://placehold.co/1920x705/008000/ffffff.png", // green bg
  },
];

export default function IslamicQuotesCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 12 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % quotes.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={quotes[current].bg}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${quotes[current].bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 z-10"></div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-3xl px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={quotes[current].text}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div className="mb-6">
              <span className="text-5xl text-green-400">“</span>
            </motion.div>

            {/* Arabic Text */}
            <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed mb-4">
              {quotes[current].text}
            </p>

            {/* English Translation */}
            <p className="text-lg md:text-xl font-medium text-gray-200 leading-relaxed mb-4">
              {quotes[current].translation}
            </p>

            {/* Source */}
            <p className="text-gray-300 text-sm">{quotes[current].source}</p>
          </motion.div>
        </AnimatePresence>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 gap-2">
          {quotes.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full transition ${
                idx === current ? "bg-green-500" : "bg-white/50"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}

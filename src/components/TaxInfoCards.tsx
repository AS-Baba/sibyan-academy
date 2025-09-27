"use client";

import { BookOpen, GraduationCap, HeartHandshake } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Qur’an Memorization",
    description:
      "We provide structured programs to help students memorize the Noble Qur’an with proper tajweed and understanding.",
    icon: <BookOpen className="w-6 h-6 text-white" />,
    href: "/quran-memorization",
  },
  {
    title: "Islamic & Modern Education",
    description:
      "Our curriculum blends Islamic knowledge with modern academic subjects, ensuring holistic development for every child.",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    href: "/curriculum",
  },
  {
    title: "Moral & Character Building",
    description:
      "We nurture discipline, respect, and good manners, raising students with strong Islamic values and leadership skills.",
    icon: <HeartHandshake className="w-6 h-6 text-white" />,
    href: "/values",
  },
];

export default function ServicesCards() {
  return (
    <section className="py-12">
      <div className="lg:w-3/6 px-4">
        <motion.h2
          className="text-3xl font-bold text-white mb-2"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Our Services
        </motion.h2>
        <motion.h2
          className="text-lg text-white mb-2"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Hidayatus-Sibyan Academy is committed to nurturing knowledge, faith,
          and character through Islamic and modern education.
        </motion.h2>
      </div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="relative border rounded-md shadow-sm bg-white p-6 cursor-pointer min-h-[400px]"
            >
              {/* Icon Circle */}
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#056839] mb-4 mt-20">
                {card.icon}
              </div>

              {/* Status */}
              <span className="text-sm text-gray-500 block mb-2">
                Available
              </span>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 leading-snug">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {card.description}
              </p>

              {/* Bottom Right Arrow */}
              <div className="absolute bottom-2 right-2">
                <Link
                  href={card.href}
                  className="flex items-center justify-center w-7 h-7 rounded-sm bg-[#056839] text-white hover:bg-[#056839]/10 hover:text-[#056839] transition"
                >
                  <span className="text-xs">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

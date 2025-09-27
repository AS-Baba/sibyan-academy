"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    title: "Hidayatus-Sibyan Academy",
    description: "Nurturing Knowledge, Faith, and Character",
    button: { label: "Enroll Your Child Today", href: "/admissions" },
    image: "/assets/hidaya/guest.jpeg", // students on assembly ground
  },
  {
    title: "Quality Islamic & Modern Education",
    description: "Blending Islamic values with academic excellence",
    button: { label: "Learn More", href: "/about" },
    image: "/assets/hidaya/modern.jpeg", // students in class with teachers
  },
  {
    title: "Dedicated Teachers",
    description: "Guiding students with patience and wisdom",
    button: { label: "Meet Our Teachers", href: "/staff" },
    image: "/assets/hidaya/hidayaTeacherAndStudents.jpeg",
  },
  {
    title: "Strong Moral Foundation",
    description: "Instilling discipline, respect, and Islamic virtues",
    button: { label: "Join Our Community", href: "/signup" },
    image: "/assets/hidaya/HidayaAssemblyGround.jpeg",
  },
  {
    title: "Academic Excellence",
    description: "Helping students achieve their best potential",
    button: { label: "Explore Our Curriculum", href: "/curriculum" },
    image: "/assets/hidaya/hidayaMallHarun.jpeg",
  },
  {
    title: "Memorization & Islamic Studies",
    description: "Building a generation rooted in Qur’an & Sunnah",
    button: { label: "Start Learning Today", href: "/quran" },
    image: "/assets/hidaya/studies.jpeg",
  },
  {
    title: "Extracurricular Activities",
    description: "Balancing academics with sports, arts, and creativity",
    button: { label: "See Activities", href: "/activities" },
    image: "/assets/hidaya/extra-curicula.jpeg",
  },
  {
    title: "Community & Brotherhood",
    description: "A place where every child belongs",
    button: { label: "Visit Us", href: "/contact" },
    image: "/assets/hidaya/community.jpeg",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-play every 6s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[400px] md:h-[90vh] flex items-center justify-center overflow-hidden border-b ">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slides[current].image}
              alt={slides[current].title}
              fill
              // className="object-contain"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="text-2xl md:text-6xl font-bold tracking-tight"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              {slides[current].title}
            </h1>
            <h2
              className="text-lg md:text-4xl font-bold tracking-tight"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              {slides[current].description}
            </h2>

            <div className="mt-8 flex justify-center">
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-lg px-6 py-3"
              >
                <Link href={slides[current].button.href}>
                  {slides[current].button.label}
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="max-sm:hidden absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-transparent border border-white hover:bg-white/40 p-3 rounded text-white"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="max-sm:hidden absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-transparent border border-white hover:bg-white/40 p-3 rounded text-white"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 w-2 rounded-full transition ${
              current === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

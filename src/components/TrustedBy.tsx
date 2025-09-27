"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const logos = [
  { src: "/assets/partners-logos/5c011f61.svg", alt: "..." },
  { src: "/assets/partners-logos/Coft.jpg", alt: "Coft" },
  { src: "/assets/partners-logos/Credo.svg", alt: "Credo" },
  { src: "/assets/partners-logos/etranzact-Zamfara.webp", alt: "etranzact" },
  { src: "/assets/partners-logos/firsmini.png", alt: "Firsmin" },
  {
    src: "/assets/partners-logos/interswitch_Zamfara_logo.svg",
    alt: "Interswitch",
  },
  { src: "/assets/partners-logos/JTB.png", alt: "JTB" },
  { src: "/assets/partners-logos/Mukhaf.webp", alt: "Mukhaf" },
  { src: "/assets/partners-logos/Prime.jpg", alt: "Prime" },
  { src: "/assets/partners-logos/remita_Zamfara_new_logo.svg", alt: "Remita" },
];

export default function TrustedBy() {
  return (
    <section className="py-16 bg-white border-t border-border/50">
      <div className="container mx-auto px-4 text-center">
        {/* Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-center">
          {logos.map((logo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex justify-center items-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={60}
                className="h-10 object-contain grayscale hover:grayscale-0 transition"
              />
            </motion.div>
          ))}
        </div>

        {/* Caption */}
        <p className="mt-10 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
          Working together with strategic partners allows us to achieve more
        </p>
      </div>
    </section>
  );
}

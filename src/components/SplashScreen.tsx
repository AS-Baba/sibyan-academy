"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [visible, setVisible] = useState(true);

  const companies = [
    {
      name: "Hidayatus-sibyan Academy",
      logo: "/assets/hidaya-logo.jpeg",
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false); // trigger fade-out first
    }, 2500); // keep visible for 2.5s before fade-out
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence
      onExitComplete={onFinish} // call onFinish *after* fade-out completes
    >
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }} // smooth fade-out
        >
          <div className="flex flex-col justify-center items-center">
            {/* Logo animation */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 15,
                duration: 1.2,
              }}
            >
              <div className="flex gap-4">
                {companies.map((c, i) => (
                  <Image
                    key={i}
                    src={c.logo}
                    width={70}
                    height={70}
                    alt={`${c.name} logo`}
                    className="rounded-full shadow-md hover:scale-105 transition-transform"
                  />
                ))}
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              {/* Company Titles */}
              <div className="text-center mt-2">
                <h1 className="text-lg md:text-2xl font-[700] text-base font-bold text-primary">
                  Hidayatus-sibyan Academy
                </h1>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

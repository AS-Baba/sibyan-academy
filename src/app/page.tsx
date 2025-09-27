"use client";

import { motion } from "framer-motion";
import HeroCarousel from "@/components/HeroCarousel";
import TrustedBy from "@/components/TrustedBy";
import TaxInfoCards from "@/components/TaxInfoCards";
import TextCarousel from "@/components/TextCarousel";
import NewsEvents from "@/components/NewsEvents";
import GovernorMessage from "@/components/GovernorMessage";
import ServicesSection from "@/components/ServicesSection";

const FeatureCard = ({
  icon,
  title,
  description,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}) => {
  return (
    <motion.div
      variants={fadeIn}
      className="bg-card/60 backdrop-blur-sm p-6 rounded-lg shadow-sm hover:shadow-primary/10 transition-shadow duration-300 border border-primary/10 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
      <div className="relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-lg text-primary">
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-bold text-primary">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const HowItWorksStep = ({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) => {
  return (
    <motion.div
      variants={fadeIn}
      className="flex flex-col items-center text-center"
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary font-bold text-sm md:text-2xl mb-4 border-2 border-primary/20">
        {number}
      </div>
      <h3 className=" md:text-xl font-bold text-primary mb-2">{title}</h3>
      <p className="max-sm:hidden  text-muted-foreground max-w-xs">
        {description}
      </p>
    </motion.div>
  );
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeIn = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <main className="flex-grow">
        <HeroCarousel />
        <GovernorMessage />
        <TrustedBy />

        <section id="how-it-works" className="py-10 md:py-24 bg-primary">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={stagger}
            className="container mx-auto px-4 sm:px-6 lg:px-8"
          >
            <TaxInfoCards />
          </motion.div>
        </section>
        <ServicesSection />
        <TextCarousel />

        <NewsEvents />
      </main>
    </div>
  );
}

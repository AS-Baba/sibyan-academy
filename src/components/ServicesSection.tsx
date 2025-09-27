"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, HeartHandshake, Users } from "lucide-react";
import { useRouter } from "next/navigation";

const services = [
  { icon: BookOpen, label: "Qur’an Memorization", href: "/quran" },
  {
    icon: GraduationCap,
    label: "Islamic & Modern Education",
    href: "/curriculum",
  },
  {
    icon: HeartHandshake,
    label: "Moral & Character Building",
    href: "/values",
  },
  { icon: Users, label: "Counseling & Guidance", href: "/guidance" },
];

export default function ServicesSection() {
  const router = useRouter();

  const handleNavigate = (href: string) => {
    if (href && href !== "#") {
      router.push(href);
    }
  };

  return (
    <section className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            onClick={() => handleNavigate(service.href)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="cursor-pointer flex items-center gap-3 p-6 bg-[#056839] text-white rounded-md shadow-md hover:shadow-lg transition"
          >
            <service.icon size={40} className="text-white" />
            <span className="font-semibold text-lg">{service.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

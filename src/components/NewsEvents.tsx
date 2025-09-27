"use client";

import { BookOpen, Users, Calendar } from "lucide-react";
import Image from "next/image";

const news = [
  {
    platform: "School Update",
    icon: <BookOpen className="text-green-600" />,
    date: "15 Sept 2025",
    title: "New Qur’an Memorization Class Introduced",
    description:
      "Hidayatus-Sibyan has launched an advanced Qur’an memorization program for both beginners and advanced students.",
    image: "/assets/hidaya/new-class.jpeg",
    link: "#",
  },
  {
    platform: "Community Event",
    icon: <Users className="text-blue-600" />,
    date: "8 Sept 2025",
    title: "Islamic Lecture on Good Manners",
    description:
      "An engaging lecture on Islamic morals and good manners was organized for students and parents.",
    image: "/assets/hidaya/lecture1.jpeg",
    link: "#",
  },
  {
    platform: "Special Occasion",
    icon: <Calendar className="text-purple-600" />,
    date: "1 Sept 2025",
    title: "Eid Celebration at Hidayatus-Sibyan",
    description:
      "Students and staff came together to celebrate Eid with prayers, recitations, and community activities.",
    image: "/assets/hidaya/eid.jpeg",
    link: "#",
  },
];

export default function NewsEvents() {
  return (
    <section className="py-16 border-b">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <p className="uppercase tracking-wider text-sm text-muted-foreground">
            Latest Updates
          </p>
          <h2 className="text-3xl font-bold">News & Events</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left side list */}
          <div className="space-y-6">
            {news.map((item, index) => (
              <div
                key={index}
                className="border-b pb-4 flex items-start gap-3 text-sm"
              >
                <span className="mt-1">{item.icon}</span>
                <div>
                  <p className="text-muted-foreground text-xs mb-1">
                    {item.platform} • {item.date}
                  </p>
                  <a
                    href={item.link}
                    className="font-medium hover:text-primary transition-colors"
                  >
                    {item.title}
                  </a>
                  <p className="text-muted-foreground text-xs mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right side cards */}
          <div className="col-span-2 grid sm:grid-cols-2 gap-6">
            {news.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow rounded-lg overflow-hidden"
              >
                <div className="relative w-full h-40">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">
                    {item.platform} • {item.date}
                  </p>
                  <a
                    href={item.link}
                    className="block font-semibold hover:text-primary transition-colors"
                  >
                    {item.title}
                  </a>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

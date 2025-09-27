"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type BoardMember = {
  name: string;
  role: string;
  photoSrc?: string;
  profileLink?: string;
};

const boardMembers: BoardMember[] = [
  {
    name: "Engr. Musa Abdullahi",
    role: "Managing Director / CEO",
    photoSrc: "/assets/management-team/namadi.jpeg",
    profileLink: "/board/musa-abdullahi",
  },
  {
    name: "Hajiya Fatima Usman",
    role: "Executive Director, Petroleum Trading",
    photoSrc: "/assets/management-team/namadi.jpeg",
    profileLink: "/board/fatima-usman",
  },
  {
    name: "Ibrahim Sule",
    role: "Executive Director, Haulage & Logistics",
    photoSrc: "/assets/management-team/namadi.jpeg",
    profileLink: "/board/ibrahim-sule",
  },
  {
    name: "Aisha Bello",
    role: "Director, Telecom Infrastructure",
    photoSrc: "/assets/management-team/namadi.jpeg",
    profileLink: "/board/aisha-bello",
  },
  {
    name: "Mohammed Kabiru",
    role: "Director, Finance & Admin",
    photoSrc: "/assets/management-team/namadi.jpeg",
    profileLink: "/board/mohammed-kabiru",
  },
  {
    name: "Sarah Danjuma",
    role: "Director, Corporate Services",
    photoSrc: "/assets/management-team/namadi.jpeg",
    profileLink: "/board/sarah-danjuma",
  },
];

export default function BoardMembers() {
  return (
    <section className="min-h-screen bg-gray-50 py-12">
      {/* Banner */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full bg-gradient-to-r from-[#056839] to-[#08994f] py-10 mb-12 shadow-lg text-center rounded-b-3xl"
      >
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">
          Our Leadership Team
        </h1>
        <p className="mt-2 text-zinc-200">
          Meet the professionals driving excellence at Flow Oil and Gas Services
          LTD.
        </p>
      </motion.div>

      {/* Members Grid */}
      <div className="container mx-auto px-6 lg:px-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {boardMembers.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 flex flex-col items-center"
            >
              {/* Profile Photo */}
              {member.photoSrc ? (
                <div className="mb-4 rounded-md overflow-hidden shadow">
                  <Image
                    src={member.photoSrc}
                    alt={member.name}
                    width={260}
                    height={160}
                    className="object-cover object-center mx-auto"
                  />
                </div>
              ) : (
                <div className="w-40 h-40 mb-4 rounded-md bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">No Photo</span>
                </div>
              )}

              {/* Member Info */}
              <h2 className="text-lg font-bold text-gray-800 text-center">
                {member.name}
              </h2>
              <p className="text-gray-600 text-sm text-center mt-1">
                {member.role}
              </p>

              {/* View Profile */}
              {member.profileLink && (
                <Link
                  href={member.profileLink}
                  className="mt-4 inline-flex items-center px-4 py-2 text-sm font-medium text-[#056839] border border-[#056839] rounded-md hover:bg-[#056839] hover:text-white transition"
                >
                  View Profile →
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowBigRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function GovernorMessage() {
  const router = useRouter();

  return (
    <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
      {/* Text Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
          Message From the Director
        </h2>
        <h3 className="text-lg font-semibold text-gray-700">
          Haruna Sulaiman Bako
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Director,{" "}
          <span className="font-semibold">Hidayatus-Sibyan Academy</span>
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          At Hidayatus-Sibyan Academy, our mission is to provide a balanced
          education that combines Islamic values with modern academic
          excellence. We are dedicated to nurturing students who embody
          knowledge, faith, and strong moral character.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          With a team of committed teachers and a supportive community, we
          strive to guide our students towards success both in this world and
          the Hereafter. Our focus is on instilling discipline, respect, and a
          love for learning.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Together with parents and guardians, we aim to raise a generation of
          leaders who will contribute positively to society and uphold Islamic
          values wherever they go.
        </p>

        <a
          onClick={() => router.push("#")}
          className="inline-flex items-center text-primary font-medium hover:underline mt-4"
        >
          <span className="mr-2">
            <ArrowBigRight />
          </span>
          Read More…
        </a>
      </motion.div>

      {/* Image Section */}
      <motion.div
        className="max-sm:hidden flex justify-center "
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Image
          src="/assets/hidaya/director.jpeg" // Replace with Director's image path
          alt="Director Haruna Sulaiman Bako"
          width={500}
          height={750}
          className="rounded-md shadow-lg"
        />
      </motion.div>
    </section>
  );
}

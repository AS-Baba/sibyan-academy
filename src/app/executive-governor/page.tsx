"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function GovernorProfile() {
  return (
    <section className="min-h-screen bg-gray-100 py-12">
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-gradient-to-r from-[#056839] to-[#08994f] py-12 mb-12 shadow-lg overflow-hidden rounded-b-3xl"
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">
            Dauda Lawal Dare
          </h1>
          <p className="mt-2 text-lg md:text-xl text-zinc-200">
            Executive Governor of Zamfara State
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <Image
              src="/assets/images/dauda-lawal-2.jpeg" // replace with actual photo
              alt="Governor Dauda Lawal"
              width={400}
              height={500}
              className="rounded-xl shadow-xl object-cover"
            />
          </motion.div>

          {/* Bio / Text Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <h2 className="text-xl font-bold text-gray-800">Biography</h2>
            <p className="text-gray-700 leading-relaxed">
              Dauda Lawal Dare was born on 2 September 1965 in Zamfara State. He
              obtained his B.Sc and M.Sc in Political Science at Ahmadu Bello
              University. He later earned a Ph.D. in Business Administration
              from Usmanu Danfodiyo University. :contentReference[oaicite:4]
            </p>

            <h2 className="text-xl font-bold text-gray-800">Career</h2>
            <p className="text-gray-700 leading-relaxed">
              Before entering public service, he had a distinguished career in
              banking. He served as Executive Director, Public Sector North at
              First Bank of Nigeria. :contentReference[oaicite:5]
            </p>

            <h2 className="text-xl font-bold text-gray-800">Governorship</h2>
            <p className="text-gray-700 leading-relaxed">
              In the 2023 Zamfara State elections, Dauda Lawal was elected under
              the Peoples Democratic Party (PDP), defeating the then-incumbent
              governor. He assumed office on 29 May 2023.
              :contentReference[oaicite:6]
            </p>

            {/* Optional Additional Sections */}
            <h2 className="text-xl font-bold text-gray-800">
              Vision & Focus Areas
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Security enhancement across the state.</li>
              <li>Education and healthcare system improvement.</li>
              <li>Empowerment of youths and women.</li>
              <li>Agriculture and food security development.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

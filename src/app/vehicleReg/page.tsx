"use client";

import { Download } from "lucide-react";
import { motion } from "framer-motion";
const revenueDescriptions = [
  "Receipt of Purchase",
  "Means of Identification",
  "Custom Duty/Invoice Receipt",
  "Phone Number",
  "Color of the Vehicle",
];

export default function TaxInformation() {
  return (
    <section>
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative w-full lg:h-[180px] bg-gradient-to-r from-[#056839] to-[#08994f] py-10 mb-12 shadow-lg text-center mt-[45px] rounded-md overflow-hidden"
      >
        {/* Decorative overlay */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

        {/* Content */}
        <div className="relative z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-wide drop-shadow-lg"
          >
            Vehicle and Motor Cycle Registration
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-2 text-[13px] md:text-[14px] text-zinc-100 mt-4 max-w-3xl mx-auto leading-relaxed"
          >
            <p>
              Please below are the information required for Vehicle & Motor
              Cycle Registration and Renewal of particular
            </p>
            <p>
              Click the button below to save a copy to your device for offline
              access.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="md:col-span-2 space-y-6"
        >
          <div>
            <ul className="list-disc list-inside space-y-1 text-gray-600 h-[300px]  pr-3">
              {revenueDescriptions.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  viewport={{ once: true }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>

            <p className="mt-auto text-sm text-gray-700 bg-green-50 border border-green-200 p-3 rounded-lg">
              <strong>Vehicle Renewal: </strong>
              Provide the Expired Particulars
            </p>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="md:col-span-1 bg-gray-50 border rounded-lg p-6 shadow-sm flex flex-col items-center justify-center"
        >
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            Download Tax Document
          </h3>
          <a
            href="/assets/downloadableFiles/MLA-Vehicle-Reg.pdf" // put your PDF in /public
            download="MLA-Vehicle-Reg.pdf"
            className="inline-flex items-center px-4 py-2 bg-[#056839] text-white font-semibold rounded-lg shadow hover:bg-green-700 transition"
          >
            <Download className="mr-2" size={18} />
            Download PDF
          </a>
        </motion.div>
      </div>
    </section>
  );
}

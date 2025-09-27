"use client";

import { Download } from "lucide-react";
import { motion } from "framer-motion";

export default function PowerToCollectLGATaxes() {
  return (
    <section>
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full lg:h-[150px] bg-[#056839] py-6 mb-10 shadow-md text-center mt-[45px]"
      >
        <h1 className="text-3xl font-bold text-white">
          Power to Collect LGA Taxes Document
        </h1>
        <div className="flex flex-col gap-2 text-[12px] text-zinc-200 mt-3">
          <p>
            This document outlines the authority of the Zamfara State Internal
            Revenue Service to collect taxes, levies, and fees on behalf of
            Local Government Areas (LGAs).
          </p>

          <p>
            Click the button below to download the document for{" "}
            <strong>official reference and compliance</strong>.
          </p>
        </div>
      </motion.div>

      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="md:col-span-2 space-y-6"
        >
          {[
            {
              items: [
                "It provides clear guidelines on the scope of taxes collectible at the LGA level and ensures compliance with state tax laws.",
              ],
            },
          ].map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              {section.items.length > 0 && (
                <div className="list-disc list-inside space-y-1 text-gray-600">
                  {section.items.map((item, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      viewport={{ once: true }}
                    >
                      {item}
                    </motion.p>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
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
            href="/assets/downloadableFiles/ZAMFARA-POWER-OF-ATTORNEY-bw-GUSAU-and-ZIRS.pdf" // put your PDF in /public
            download="ZAMFARA-POWER-OF-ATTORNEY-bw-GUSAU-and-ZIRS.pdf"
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

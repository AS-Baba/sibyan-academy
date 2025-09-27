"use client";

import { Download } from "lucide-react";
import { motion } from "framer-motion";

export default function TaxInformation() {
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
          Download the Tax Information Document
        </h1>
        <div className="flex flex-col gap-2 text-[12px] text-zinc-200 mt-3">
          <p>
            Get the complete details about tax types, systems of tax,
            administration, and levies in a single document.
          </p>
          <p>
            This PDF contains all the important information you need to stay
            compliant and understand how Zamfara State taxes work.
          </p>
          <p>
            Click the button below to save a copy to your device for
            <strong> offline </strong>
            access.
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
              title: "TAX TYPES",
              items: [
                "TAX TYPES",
                "CAPITAL GAINS TAX (INDIVIDUALS ONLY)",
                "STAMP DUTIES",
                "BUSINESS PREMISES LEVY",
                "WITHHOLDING TAXES",
                "DEVELOPMENT LEVY",
              ],
            },
            {
              title: "SYSTEM OF TAX",
              items: ["Progressive Tax", "Regressive Tax"],
            },
            { title: "TAX ADMINISTRATION", items: [] },
            { title: "TAX COLLECTION", items: [] },
            { title: "TAXES AND LEVIES DUE TO LOCAL GOVERNMENT", items: [] },
          ].map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {section.title}
              </h2>
              {section.items.length > 0 && (
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {section.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      viewport={{ once: true }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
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
            href="/assets/downloadableFiles/TAX-TYPES.pdf" // put your PDF in /public
            download="TAX-TYPES.pdf"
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

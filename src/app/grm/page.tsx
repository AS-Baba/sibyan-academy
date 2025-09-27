"use client";

import { Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Grm() {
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
          Grievance Redress Mechanism (GRM) Policy
        </h1>
        <div className="flex flex-col gap-2 text-[12px] text-zinc-200 mt-3">
          <p>
            Access the official Grievance Redress Mechanism (GRM) Policy of the
            Zamfara State Internal Revenue Service, designed to provide
            taxpayers and stakeholders with clear channels for submitting
            complaints and feedback.
          </p>
          <p>
            This document explains the procedures for lodging grievances, the
            response timelines, and the escalation process to ensure fair and
            transparent resolution of issues.
          </p>
          <p>
            Click the button below to download the GRM Policy for{" "}
            <strong>guidance and reference</strong>.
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
                "Purpose and Objectives",
                "Scope",

                "Exclusions",

                "GRM Structure and Responsibilities",
                "Roles and Responsibilities",
                "Grievance Handling Process",
                "Acknowledgment",
                "Initial Assessment",
                "Investigation and Resolution",
                "Appeal Process",
                "Closure",
                "Monitoring and Reporting",
                "Reporting",
                "Stakeholder Engagement and Communication",
                "Feedback Mechanism",
                "Confidentiality and Non-Retaliation",
                "Legal and Regulatory Compliance",
                "Support and Resources",
                "Communication Strategy",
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
            href="/assets/downloadableFiles/Grievance-Redress-Mechanism-2023.pdf" // put your PDF in /public
            download="Grievance-Redress-Mechanism-2023.pdf"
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

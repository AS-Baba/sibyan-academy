"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const offices = [
  { name: "Zonal Office Gummi", address: "Gummi, Zamfara State" },
  { name: "Zonal Office T/Mafara", address: "Talata Mafara, Zamfara State" },
  { name: "Zonal Office K/Namoda", address: "Kaura Namoda, Zamfara State" },
  { name: "Zonal Office Tsafe", address: "Tsafe, Zamfara State" },
];

export default function TaxOfficesPage() {
  return (
    <section className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <div className="w-full bg-[#056839] py-12 text-center shadow-md">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Zamfara State Tax Offices
        </h1>
        <p className="mt-2 text-gray-200 text-sm md:text-base max-w-2xl mx-auto">
          Locate and connect with our zonal tax offices across Zamfara State.
          These offices are available to assist you with tax inquiries,
          payments, and compliance support.
        </p>
      </div>

      {/* Office Grid */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {offices.map((office, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center text-center border hover:shadow-lg transition"
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#056839]/10 mb-4">
              <MapPin size={28} className="text-[#056839]" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">
              {office.name}
            </h3>
            <p className="text-sm text-gray-600 mt-2">{office.address}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

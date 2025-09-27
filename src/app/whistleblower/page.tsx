"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const lgas = [
  "Anka",
  "Bakura",
  "Bukuyum",
  "Birnin Magaji",
  "Bungudu",
  "Gummi",
  "Gusau",
  "Kauran Namoda",
  "Maradun",
  "Maru",
  "Shinkafi",
  "Talata Mafara",
  "Tsafe",
  "Zurmi",
];

const reportTypes = [
  "Fraud",
  "Bribery / Corruption",
  "Illegal Collection of Taxes",
  "Embezzlement",
  "Unprofessional Behaviour",
  "Abuse of Office",
  "Other",
];

export default function WhistleblowerPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    lga: "",
    type: "",
    details: "",
    file: null as File | null,
  });

  const handleChange = (e: any) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, file: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Whistleblower Report Submitted:", formData);
    alert("Whistleblower report submitted successfully. Thank you!");
  };

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <div className="w-full bg-[#056839] py-10 text-center text-white shadow-md mt-10">
        <h1 className="text-3xl font-bold">Whistleblower Report</h1>
        <p className="mt-2 text-sm text-green-100 max-w-3xl mx-auto">
          Use this secure channel to report fraud, corruption, or any misconduct
          anonymously or with your contact details. Your identity will be kept
          strictly confidential.
        </p>
      </div>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto max-w-4xl bg-white shadow-lg rounded-lg p-8 mt-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Optional personal details */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name (Optional)
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone (Optional)
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email (Optional)
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              LGA *
            </label>
            <select
              name="lga"
              value={formData.lga}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            >
              <option value="">Select LGA</option>
              {lgas.map((lga, idx) => (
                <option key={idx} value={lga}>
                  {lga}
                </option>
              ))}
            </select>
          </div>

          {/* Report type */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Nature of Report *
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            >
              <option value="">Select Type</option>
              {reportTypes.map((type, idx) => (
                <option key={idx} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Details */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Report Details *
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Provide as much detail as possible..."
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          {/* File upload */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Upload Evidence (Optional)
            </label>
            <input
              type="file"
              name="file"
              onChange={handleChange}
              className="mt-2 w-full text-sm text-gray-700"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="mt-8 text-right">
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-6 py-3 bg-[#056839] text-white font-semibold rounded-lg shadow hover:bg-green-700 transition"
          >
            Submit Report
          </motion.button>
        </div>
      </motion.form>
    </section>
  );
}

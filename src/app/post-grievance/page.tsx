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

const enquiryTypes = [
  "General Admin",
  "General issues on PAYE",
  "General issues on Revenue",
  "General issues on Tax Audit",
  "General issues on TIN",
  "General issues on WHT",
  "Guidiance",
  "Illegal Collection of Cash",
  "Illegal Collection of tickets",
  "Informal Sector",
  "Ministerial",
  "Multiple Taxation",
  "Others",
  "Payment Channels Enquiry",
  "Pools and betting",
  "Public Announcement",
  "Rental Income",
  "Road Safety Matters",
  "Tax Education",
  "Tax Type",
  "TCC Request",
  "TDL",
  "Unprofessional Behaviour",
];

export default function GrievancePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    tin: "",
    caseNumber: "",
    phone: "",
    email: "",
    callTime: "",
    callDate: "",
    enquiry: "",
    address: "",
    lga: "",
    state: "Zamfara",
    issue: "",
    remark: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    alert("Grievance submitted successfully!");
  };

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <div className="w-full bg-[#056839] py-10 text-center text-white shadow-md mt-10">
        <h1 className="text-3xl font-bold">Submit a Grievance / Complaint</h1>
        <p className="mt-2 text-sm text-green-100">
          Please fill out the form below to lodge your grievance, complaint, or
          suggestion with the Zamfara State Internal Revenue Service.
        </p>
      </div>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto max-w-5xl bg-white shadow-lg rounded-lg p-8 mt-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              TIN *
            </label>
            <input
              type="text"
              name="tin"
              value={formData.tin}
              onChange={handleChange}
              required
              className="mt-1  w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Case Number *
            </label>
            <input
              type="text"
              name="caseNumber"
              value={formData.caseNumber}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Call Time *
            </label>
            <input
              type="time"
              name="callTime"
              value={formData.callTime}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Call Date *
            </label>
            <input
              type="date"
              name="callDate"
              value={formData.callDate}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nature of Enquiry *
            </label>
            <select
              name="enquiry"
              value={formData.enquiry}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            >
              <option value="">Select Nature</option>
              {enquiryTypes.map((type, idx) => (
                <option key={idx} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Address *
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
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

          <div>
            <label className="block text-sm font-medium text-gray-700">
              State *
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              disabled
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm bg-gray-100"
            />
          </div>
        </div>
        <div className="w-full mt-4">
          <div className="md:col-span- w-full">
            <label className="block text-sm font-medium text-gray-700">
              Issues *
            </label>
            <textarea
              name="issue"
              value={formData.issue}
              onChange={handleChange}
              required
              rows={3}
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>
          <div className="md:col-span-">
            <label className="block text-sm font-medium text-gray-700">
              Remark
            </label>
            <textarea
              name="remark"
              value={formData.remark}
              onChange={handleChange}
              rows={3}
              className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839]"
            />
          </div>
        </div>

        <div className="mt-8 text-right">
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-6 py-3 bg-[#056839] text-white font-semibold rounded-lg shadow hover:bg-green-700 transition"
          >
            Submit
          </motion.button>
        </div>
      </motion.form>
    </section>
  );
}

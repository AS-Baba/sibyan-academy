"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function TCCVerification() {
  const [certificateNo, setCertificateNo] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | string>(null);

  const handleVerify = () => {
    if (!certificateNo.trim()) {
      setError("Please enter a certificate number.");
      setResult(null);
      return;
    }
    setError("");
    // Mock validation
    if (certificateNo === "123456") {
      setResult(" TCC Verified Successfully!");
    } else {
      setResult(" TCC Not Found");
    }
  };

  return (
    <section className="min-h-screen bg-green-50">
      {/* 🔹 Top Banner */}
      <div className="w-full bg-[#056839] py-10 text-center shadow-md mt-10">
        <h1 className="text-3xl font-bold text-white">TCC Verification</h1>
        <p className="mt-2 text-green-100 max-w-2xl mx-auto text-sm md:text-base">
          Verify the authenticity of your{" "}
          <span className="font-semibold">Tax Clearance Certificate</span> using
          your certificate number.
        </p>
      </div>

      {/* 🔹 Content */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Vector Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="hidden md:block"
        >
          <Image
            src="/assets/vectors/tcc2.jpg" // place your illustration in /public/assets/vectors/
            alt="TCC Verification"
            width={550}
            height={500}
            className="object-cover"
          />
        </motion.div>

        {/* Input Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white shadow-lg rounded-xl p-8 text-center border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-[#056839] mb-2">
            Verify Certificate
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Enter your <strong>Certificate Number</strong> below to check its
            validity.
          </p>

          {/* Input */}
          <div className="flex max-sm:flex-col items-center gap-2">
            <input
              type="text"
              placeholder="Enter Certificate No."
              value={certificateNo}
              onChange={(e) => setCertificateNo(e.target.value)}
              className="flex-1 rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839] focus:outline-none"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleVerify}
              className=" px-5 py-3 bg-[#056839] text-white font-semibold rounded-lg shadow hover:bg-green-700 transition"
            >
              Verify
            </motion.button>
          </div>

          {/* Error */}
          {error && (
            <p className="mt-3 text-sm text-red-600 font-medium">{error}</p>
          )}

          {/* Result */}
          {result && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mt-6 text-lg font-semibold ${
                result.includes("Not") ? "text-red-600" : "text-green-600"
              }`}
            >
              {result}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

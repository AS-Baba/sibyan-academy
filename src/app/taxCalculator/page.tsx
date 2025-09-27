"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import Image from "next/image";

export default function TaxCalculator() {
  const [income, setIncome] = useState<number | string>("");
  const [rate, setRate] = useState<number>(10); // default 10%
  const [tax, setTax] = useState<number | null>(null);

  const handleCalculate = () => {
    if (!income || isNaN(Number(income))) return;
    const taxAmount = (Number(income) * rate) / 100;
    setTax(taxAmount);
  };

  return (
    <section className="">
      {/* Top Banner */}
      <div className="w-full lg:h-[150px] bg-[#056839] py-6 mb-10  shadow-md text-center mt-[45px]">
        <h1 className="text-3xl font-bold text-white">
          {" "}
          Use the Tax Calculator
        </h1>
        <div className=" flex flex-col gap-2 text-[12px] text-zinc-200 mt-3">
          <p>
            Quickly estimate how much tax you’ll need to pay based on your
            income and applicable rates.
          </p>
          <p>
            This tool helps individuals and businesses understand their payable
            tax amount before making payments, ensuring transparency and better
            financial planning.
          </p>
          <p>
            Simply enter your income, select a tax rate, and click Calculate to
            see your results instantly.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10  container mx-auto px-6 py-12">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="hidden lg:block bg-white shadow-lg rounded-xl p-6"
        >
          <Image
            src={"/assets/vectors/taxCalc.png"}
            width={600}
            height={600}
            alt="Tax Illustration"
            className="rounded-lg"
          />
        </motion.div>

        {/* Calculator Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8"
        >
          {/* Title */}
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="text-[#056839]" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">Tax Calculator</h2>
          </div>

          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Enter Your Income
              </label>
              <input
                type="number"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                placeholder="e.g. 500000"
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">
                Select Tax Rate
              </label>
              <select
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839] focus:outline-none"
              >
                <option value={5}>5%</option>
                <option value={10}>10%</option>
                <option value={15}>15%</option>
                <option value={20}>20%</option>
                <option value={25}>25%</option>
              </select>
            </div>

            {/* Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleCalculate}
              className="w-full bg-[#056839] text-white font-semibold py-3 rounded-lg hover:bg-green-800 transition"
            >
              Calculate
            </motion.button>
          </div>

          {/* Result */}
          {tax !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center"
            >
              <p className="text-gray-600">Your Payable Tax:</p>
              <h3 className="text-2xl font-bold text-[#056839]">
                ₦ {tax.toLocaleString()}
              </h3>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

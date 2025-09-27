"use client";

import { motion } from "framer-motion";
import { FileText, LogIn, CreditCard } from "lucide-react";

export default function TaxpayerRegistration() {
  const steps = [
    {
      title: "Step 1: One-Time Taxpayer Registration",
      icon: FileText,
      details: [
        "Taxpayers (Individual and Corporate) shall be required to undergo a one-time only registration.",
        "Visit the Zamfara Revenue Automation platform at: www.payzamfara.com or official website https://irs.zm.gov.ng.",
        "Go to 'Self Service' menu and click on 'Online Self-Registration'.",
        "Scroll to the bottom and click 'Click Here to Register as Taxpayer Online'.",
        "Enter your Full Names, Address, and Mobile Number correctly.",
        "Click 'Register Now' to generate your Tax ID/Username and default Password.",
      ],
      note: "Store your Tax ID/Username safe and handy. You will be required to present it in ALL transactions with any of the MDAs in Zamfara State.",
    },
    {
      title: "Step 2: How to Login and Generate Bill/Assessment Reference",
      icon: LogIn,
      details: [
        "Visit the Zamfara Revenue Automation platform at: www.payzamfara.com.",
        "Go to 'Login' menu and click 'Login as Taxpayer'.",
        "Enter your Tax ID/Username and Default Password (1111111 for first login) or your new password.",
        "Click on 'Login'.",
        "Click the orange 'Self-Billing' button on the right side of the screen.",
        "Select the MDA to make payment to and wait for the corresponding revenue list.",
        "Select the Revenue Name you want to pay for.",
        "Enter the exact Amount (e.g. 3500 or 3100.67).",
        "Select the Year and Month the payment is meant for.",
        "Enter a brief narration in the 'Remark' field.",
        "Click 'Generate Assessment' and confirm.",
        "Click 'Print' to print out a copy of the bill or copy the Assessment Reference (e.g. P0123456789).",
      ],
    },
    {
      title: "Step 3: How to Make Payment on Transact Portal",
      icon: CreditCard,
      details: [
        "Taxpayers are required to present a valid Assessment Reference at the nearest bank branch for ALL payments to ZIRS.",
      ],
      note: "For Assistance/Support, call 07060403146, 07087216438, or email info@irs.zm.gov.ng.",
    },
  ];

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full lg:h-[180px] bg-gradient-to-r from-[#056839] to-[#08994f] py-10 shadow-lg text-center mt-[45px] relative"
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
        <div className="relative z-10 px-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide drop-shadow-lg">
            Taxpayer Registration Process Flow
          </h1>
          <p className="mt-2 text-zinc-100 text-sm md:text-base max-w-2xl mx-auto">
            Follow the step-by-step guide below to register, generate assessment
            references, and make payments with Zamfara State Internal Revenue
            Service.
          </p>
        </div>
      </motion.div>

      {/* Steps Section */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4">
              <step.icon className="text-[#056839]" size={28} />
              <h2 className="text-lg font-bold text-gray-800">{step.title}</h2>
            </div>
            <ul className="list-disc list-inside text-gray-600 text-sm space-y-2 mb-4">
              {step.details.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            {step.note && (
              <p className="mt-auto text-sm text-gray-700 bg-green-50 border border-green-200 p-3 rounded-lg">
                <strong>Note: </strong>
                {step.note}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

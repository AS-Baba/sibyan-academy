"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Users, Briefcase } from "lucide-react";

export default function SuggestionBox() {
  const [role, setRole] = useState<"taxpayer" | "staff">("taxpayer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim()) return;

    // TODO: connect to backend / API for saving suggestions
    console.log({ role, name, email, message });
    setSubmitted(true);

    // Reset form
    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <div className="w-full bg-[#056839] py-12 shadow-md text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Suggestion & Complaints Box
        </h1>
        <p className="mt-2 text-zinc-200 text-sm md:text-base max-w-2xl mx-auto">
          Your voice matters. Whether you are a taxpayer or a staff member,
          share your ideas, suggestions, or complaints to help us improve the
          services of the Zamfara State Internal Revenue Service.
        </p>
      </div>

      {/* Form Section */}
      <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Why Your Feedback Matters
          </h2>
          <p className="text-gray-600 mb-4">
            We are committed to providing efficient, transparent, and
            taxpayer/staff-friendly services. By submitting your suggestions or
            complaints, you help us identify areas for improvement and better
            meet your needs.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Report challenges you encounter in tax or work processes</li>
            <li>Suggest improvements for better service delivery</li>
            <li>Share your ideas for enhancing transparency and efficiency</li>
          </ul>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex-1 bg-white shadow-lg rounded-xl p-8 border"
        >
          {/* Toggle */}
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={() => setRole("taxpayer")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                role === "taxpayer"
                  ? "bg-[#056839] text-white shadow"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Users size={18} /> Taxpayer
            </button>
            <button
              onClick={() => setRole("staff")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                role === "staff"
                  ? "bg-[#056839] text-white shadow"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Briefcase size={18} /> Staff
            </button>
          </div>

          <h3 className="text-xl font-semibold text-[#056839] mb-6 text-center">
            {role === "taxpayer"
              ? "Submit Your Suggestion or Complaint"
              : "Submit Your Internal Feedback"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name {role === "staff" && "(required)"}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required={role === "staff"}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email {role === "staff" && "(required)"}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required={role === "staff"}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Your Suggestion / Complaint
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  role === "taxpayer"
                    ? "Write your message as a taxpayer..."
                    : "Write your feedback as a staff member..."
                }
                rows={5}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-[#056839] focus:outline-none resize-none"
                required
              />
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center gap-2 bg-[#056839] text-white font-semibold py-3 rounded-lg shadow hover:bg-green-700 transition"
            >
              <Send size={18} /> Submit Feedback
            </motion.button>
          </form>

          {submitted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-green-600 font-medium text-center"
            >
              Thank you! Your {role} feedback has been submitted.
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

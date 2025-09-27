"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Users } from "lucide-react"; // just an icon for the role

export default function ChairmanProfile() {
  return (
    <section className="min-h-screen bg-gray-100 py-12">
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-gradient-to-r from-[#056839] to-[#08994f] py-12 mb-12 shadow-lg overflow-hidden rounded-b-3xl"
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">
            Rakiya Ahmad Dodo (FCTI)
          </h1>
          <p className="mt-2 text-lg md:text-xl text-zinc-200">
            Executive Chairman, Zamfara State Internal Revenue Service (ZIRS)
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <Image
              src="/assets/images/dodo.jpeg" // replace with her actual photo in /public
              alt="Rakiya Ahmad Dodo"
              width={400}
              height={500}
              className="rounded-xl shadow-xl object-cover"
            />
          </motion.div>

          {/* Bio / Text Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <h2 className="text-xl font-bold text-gray-800">
              Executive Profile
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Rakiya Ahmad Dodo is the current Executive Chairman of the Zamfara
              State Internal Revenue Service. With over 25 years of extensive
              corporate experience, she is widely recognized for her leadership,
              governance, and tax administration expertise.
            </p>

            <h2 className="text-xl font-bold text-gray-800">
              Early Life and Education
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Born on June 9, 1976, Rakiya holds an MSc in Business
              Administration from the University of Abuja, an MBA from Ahmadu
              Bello University, Zaria, and a Business Administration degree from
              the University of Abuja.
            </p>

            <h2 className="text-xl font-bold text-gray-800">
              Professional Experience
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Rakiya has built an exceptional career in tax administration and
              corporate management. Prior to her appointment as Executive
              Chairman, she served with the Federal Inland Revenue Service
              (FIRS) in various capacities, including:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Tax Incentive Management Audit (Compliance Officer)</li>
              <li>
                Collection and Reconciliation Officer (Large Taxpayers Dept.
                Non-Oil)
              </li>
              <li>
                MDA IEITO (Ministries, Departments, and Agencies Income &
                Enterprises Tax Office)
              </li>
            </ul>

            <p className="text-gray-700 leading-relaxed">
              Before joining FIRS, she spent 10 years in the banking sector with
              Keystone Bank and Habib Nigeria Bank/Bank PHB, where she held
              several roles, including:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Head of Operations</li>
              <li>Resident Auditor (Risk Management and Control Division)</li>
              <li>Accounts Officer (Financial and Control Unit)</li>
              <li>Branch Operations Group</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800">
              Professional Affiliations and Achievements
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Associate Member of the Nigerian Institute of Management</li>
              <li>Fellow of the Chartered Institute of Taxation (FCTI)</li>
              <li>
                Associate Member of the Institute of Chartered Accountants of
                Nigeria (ACA)
              </li>
              <li>
                Most Outstanding Staff in the Large Taxpayers Department Non-Oil
                (2020 Tax Year)
              </li>
              <li>
                Best Graduating Female Student Award (Chartered Institute of
                Taxation, 2016/2017)
              </li>
              <li>
                Best Graduating Student Award (Association of Professional
                Bodies of Nigeria, 2016/2017)
              </li>
            </ul>

            <h2 className="text-xl font-bold text-gray-800">
              Leadership and Interpersonal Skills
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Rakiya is known for her integrity, intellectual agility, and
              ability to work under pressure. She is a team player with strong
              interpersonal and leadership skills, focused on accountability,
              transparency, and taxpayer satisfaction.
            </p>

            <h2 className="text-xl font-bold text-gray-800">Contact Details</h2>
            <p className="text-gray-700 leading-relaxed">
              Address: Revenue House, Sani Abacha Way, P.M.B. 1049, Gusau,
              Zamfara State. <br />
              Email: contact@irs.zm.gov.ng, info@irs.zm.gov.ng <br />
              Phone: +234 810 820 6816 · +234 905 390 9066 · +234 706 040 3146 ·
              +234 708 721 6438
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

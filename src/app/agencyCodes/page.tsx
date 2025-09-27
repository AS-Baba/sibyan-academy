"use client";

import { Download } from "lucide-react";
import { motion } from "framer-motion";
const revenueDescriptions = [
  "OFFICE OF THE ACCOUNTANT GENERAL (MINISTRY OF FINANCE)",
  "INTERNAL REVENUE SERVICE",
  "BUREAU FOR PUBLIC PROCUREMENT",
  "HOUSE OF ASSEMBLY COMMISSION",
  "MINISTRY OF INFORMATION",
  "ZAMFARA RADIO & TELEVISION SERVICES",
  "CENSORSHIP BOARD",
  "GOVERNMENT PRINTING PRESS & PUBLICATION COMPANY (LEGACY)",
  "FIRE SERVICE",
  "CIVIL SERVICE COMISSION",
  "LOCAL GOVT. SERVICE COMMISSION",
  "HAJJ COMMISSION",
  "MINISTRY OF AGRICULTURE & NATURAL RESOURCES",
  "DIRECTORATE OF AFFORESTRATION",
  "SECOND LIVESTOCK DEVELOPMENT PROJECT",
  "DIRECTORATE OF COMMODITY, MARKETING & DISTRIBUTION BOARD",
  "COLLEGE OF AGRICULTURE, BAKURA",
  "ZAMFARA AGRICULTURAL DEVELOPMENT AGENCY",
  "FARMERS AGRICUTURAL SUPPLY (FASCOM)",
  "BOARD OF SURVEY",
  "ZAMFARA STATE MARKET DEVELOPMENT AND MANAGEMENT AGENCY",
  "DIRECTORATE OF INVESTMENT AND BUSINESS DEVELOPMENT",
  "HOTELS MANAGEMENT BOARD",
  "WORKS SCHOOL",
  "ZAMFARA STATE TRANSPORT COMPANY",
  "ZAMFARA ROAD AND TRANSPORT CONTROL AGENCY (ZAROTA)",
  "VEHICLE INSPECTION OFFICE",
  "GUSAU AMUSEMENT PARK",
  "MINISTRY OF BUDGET & ECO. PLANNING",
  "ZAMFARA STATE WATER BOARD",
  "MIN. OF HOUSING AND URBAN DEVELOPMENT",
  "STATE HOUSING CORPORATION",
  "ZAMFARA URBAN AND REGIONAL PLANNING BOARD (ZUREPB)",
  "ZAMFARA GEOGRAPHICAL IMFORMATION SYSTEM (ZAGIS)",
  "HIGH COURT OF JUSTICE",
  "SHARIAH COURT OF APPEAL",
  "JUDICAIRY SERVICE COMMISSION",
  "MINISTRY OF YOUTH EMPOWERNMENT",
  "DIRECTORATE OF SPORT",
  "MINISTRY OF WOMEN AND CHILDREN AFFAIRS",
  "MINISTRY OF EDUCATION, SCIENCE & TECH.",
  "ARABIC AND ISLAMIC EDUCATION BOARD",
  "STATE LIBRARY BOARD",
  "TEACHERS SERVICE BOARD",
  "SENIOR SECONDRY SCHOOL MANT. BOARD",
  "ABDU GUSAU POLYTECHNIC TALATA MAFAR",
  "ZAMFARA COLLEGE OF ARTS AND SCIENCE ZACAS",
  "ZAMFARA STATE UNIVERSITY",
  "STATE SCHOLARSHIP BOARD",
  "COLLEGE OF EDUCATION MARU",
  "UNIVERSAL BASIC EDUCATION BOARD",
  "MINISTRY OF HEALTH",
  "KING FAHAD WOMEN & CHILDREN",
  "ZAMFARA STATE LEPROSY CONTROL CLINIC",
  "YARIMAN BAKURA SPECIALIST HOSPITAL",
  "VVF HOSPITAL CENTER",
  "GENERAL HOSPITAL GUSAU",
  "GENERAL HOSPITAL TALATA MAFARA",
  "GENERAL HOSPITAL GUMMI",
  "GENERAL HOSPITAL KAURA NAMODA",
  "GENERAL HOSPITAL ANKA",
  "GENERAL HOSPITAL TSAFE",
  "GENERAL HOSPITAL BAKURA",
  "GENERAL HOSPITAL BUKKUYUM",
  "GENERAL HOSPITAL MARADUN",
  "GENERAL HOSPITAL SHINKAFI",
  "GENERAL HOSPITAL DANSADAU",
  "GENERAL HOSPITAL ZURMI",
  "GENERAL HOSPITAL BUNGUDU",
  "GENERAL HOSPITAL MADA",
  "GENERAL HOSPITAL BIRNIN MAGAJI",
  "GENERAL HOSPITAL KAGARA T/ MAFARA",
  "GENERAL HOSPITAL MARU",
  "GENERAL HOSPITAL MAGAMI",
  "GENERAL HOSPITAL MORIKI",
  "GENERAL HOSPITAL KASUWAR DAJI",
  "COLLEGE OF NURSING SCIENCE GUSAU",
  "COLLEGE OF HEALTH SCIENCE AND TECHNOLOGY, TSAFE",
  "SCHOOL OF NURSING SCIENCES ZURMI",
  "ZAMFARA STATE DRUGS AND MEDICAL PRESUMBABLES MANAGEMENT AGENCY",
  "ZAMFARA STATE ENVIRONMENTAL PROTECTION AGENCY",
  "DIRECTORATE OF SOLID MINERALS",
  "ZAKKAT AND ENDOWMENT BOARD",
];

export default function TaxInformation() {
  return (
    <section>
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative w-full lg:h-[180px] bg-gradient-to-r from-[#056839] to-[#08994f] py-10 mb-12 shadow-lg text-center mt-[45px] rounded-md overflow-hidden"
      >
        {/* Decorative overlay */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

        {/* Content */}
        <div className="relative z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-wide drop-shadow-lg"
          >
            Agency Codes
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-2 text-[13px] md:text-[14px] text-zinc-100 mt-4 max-w-3xl mx-auto leading-relaxed"
          >
            <p>
              Agency codes are official identifiers used by different government
              ministries, departments, and agencies for tax and revenue
              collection.
            </p>
            <p>
              They ensure proper tracking of payments, accountability, and
              efficient allocation of state resources.
            </p>
            <p>
              Always confirm the correct agency code before making a payment to
              avoid misclassification or delays.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="md:col-span-2 space-y-6"
        >
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Agency CODES
            </h2>
            <ul className="list-disc list-inside space-y-1 text-gray-600 h-[400px] overflow-y-scroll pr-3">
              {revenueDescriptions.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  viewport={{ once: true }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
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
            href="/assets/downloadableFiles/Agency-Codes.pdf" // put your PDF in /public
            download="Agency-Codes.pdf"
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

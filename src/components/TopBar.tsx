"use client";
import { motion } from "framer-motion";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

import Link from "next/link";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { Mail, Phone } from "lucide-react";

export default function TopBar() {
  const showTopBar = useScrollDirection();

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: showTopBar ? 0 : -60 }}
      transition={{ duration: 0.3 }}
      className="w-full bg-gray-100 border-b border-gray-200 text-sm z-50 fixed top-0 left-0"
    >
      <div className="container mx-auto flex justify-between items-center px-4 py-2">
        {/* Contact + socials */}
        <div className="flex items-center gap-4 text-gray-700">
          <span className="flex items-center gap-1">
            <Mail size={16} />
            Hidayatussibyanacademy@gmail.com
          </span>
        </div>

        <div className="max-sm:hidden flex items-center gap-3 text-gray-600">
          <span className="flex items-center gap-1 ">
            <Phone size={16} /> <FaWhatsapp size={16} />
            0913 401 1105
          </span>
          <a
            href="https://www.facebook.com/share/177CUBBNXd/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook size={20} />
          </a>
          <a href="#">
            <FaXTwitter size={20} />
          </a>
          <a href="#">
            <FaInstagram size={20} />
          </a>
          <a href="#">
            <FaYoutube size={20} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

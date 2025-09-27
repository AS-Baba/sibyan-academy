"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useRouter } from "next/navigation";
const navItems = [
  { label: "About U", href: "aboutUs" },
  {
    label: "Tax Information",
    submenu: [
      { label: "Tax Type", href: "taxType" },
      {
        label: "Tax System",
        submenu: [
          { label: "System Of Tax", href: "" },
          { label: "Tax Administration", href: "#" },
          { label: "Tax Statistics", href: "taxStatistics" },
        ],
      },
      { label: "Revenue Codes", href: "revenueCodes" },
      { label: "Agency Codes", href: "agencyCodes" },
      { label: "Registration Steps", href: "registrationSteps" },
    ],
  },

  {
    label: "E-Payment",
    submenu: [{ label: "Pay Zamfara", href: "#" }],
  },
  { label: "News", href: "#" },
  { label: "Vehicle Registration", href: "#" },
  { label: "Verify E-TCC", href: "#" },
  {
    label: "Apply For TIN",
    submenu: [
      { label: "Individual", href: "#" },
      { label: "Company", href: "#" },
    ],
  },
  {
    label: "Guidelines",
    submenu: [
      { label: "IRS Guidelines", href: "#" },
      { label: "IRS Service Level Agreement", href: "#" },
      { label: "IRS Grievance Redress Mechanism", href: "#" },
    ],
  },
];

export default function MobileNav() {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [openSub, setOpenSub] = useState<number | null>(null);
  const router = useRouter();
  const handleNavigate = (href: any) => {
    if (href && href !== "#") {
      router.push(href);
    }
  };
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <button className="p-2">
            <Menu size={24} />
          </button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-4">
          <SheetHeader>
            <SheetTitle className="text-lg font-bold">Menu</SheetTitle>
          </SheetHeader>

          <nav className="lg:hidden mt-6 flex flex-col gap-2">
            {navItems.map((item, index) => (
              <div key={index} className="flex flex-col">
                <button
                  onClick={() => setOpenMenu(openMenu === index ? null : index)}
                  className="flex items-center justify-between py-2 px-2 text-left text-sm font-medium hover:bg-gray-100 rounded-md"
                >
                  {item.label}
                  {item.submenu && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        openMenu === index ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {openMenu === index && item.submenu && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="ml-4 flex flex-col gap-1 overflow-hidden"
                    >
                      {item.submenu.map((sub, subIndex) => (
                        <div key={subIndex} className="flex flex-col">
                          <button
                            onClick={() => {
                              setOpenSub(
                                openSub === subIndex ? null : subIndex
                              );
                              handleNavigate(item.href);
                            }}
                            className="flex items-center justify-between py-2 px-2 text-sm hover:bg-gray-100 rounded-md"
                          >
                            {sub.label}
                            {sub.submenu && (
                              <ChevronDown
                                size={14}
                                className={`transition-transform ${
                                  openSub === subIndex ? "rotate-180" : ""
                                }`}
                              />
                            )}
                          </button>

                          {/* Nested Submenu */}
                          <AnimatePresence>
                            {openSub === subIndex && sub.submenu && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="ml-4 flex flex-col gap-1 overflow-hidden"
                              >
                                {sub.submenu.map((nested, nestedIndex) => (
                                  <Link
                                    key={nestedIndex}
                                    href={nested.href}
                                    onClick={() => handleNavigate(item.href)}
                                    className="block py-2 px-2 text-sm hover:bg-gray-100 rounded-md"
                                  >
                                    {nested.label}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}

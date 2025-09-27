"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useRouter } from "next/navigation";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    submenu: [
      // { label: "Executive Governor", href: "executive-governor" },
      // { label: "Executive Chaiman", href: "executive-chairman" },
      // { label: "Executive Directors", href: "board-members" },
      // { label: "Management Team", href: "management-team" },
      // { label: "Organogram", href: "organogram" },
      // { label: "Offices", href: "taxOffices" },
    ],
  },
  { label: "Contact Us", href: "#" },
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [openSub, setOpenSub] = useState<number | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const router = useRouter();
  const showTopBar = useScrollDirection();

  const handleNavigate = (href: string) => {
    if (!href || href === "#") return;

    // Check if it's an external link
    if (href.startsWith("http://") || href.startsWith("https://")) {
      window.open(href, "_blank"); // open in new tab
    } else {
      router.push(href); // internal navigation
    }

    setSheetOpen(false);
  };

  return (
    <header
      className={`z-40 bg-background/80 backdrop-blur-lg border-b border-border/50 transition-all duration-300 ${
        showTopBar ? "relative top-10" : "fixed top-0 w-full"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Logo />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-1 justify-center gap-6 relative">
          {navItems.map((item, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setOpenMenu(index)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                onClick={() => handleNavigate(item.href || "#")}
                className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors"
              >
                {item.label}
                {item.submenu && (
                  <ChevronDown
                    size={16}
                    className="group-hover:rotate-180 transition-transform"
                  />
                )}
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {openMenu === index && item.submenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-md py-2 w-56 z-50"
                  >
                    {item.submenu.map((sub, subIndex) => (
                      <div key={subIndex} className="relative group/sub">
                        <button
                          onClick={() => handleNavigate(sub.href || "#")}
                          className="block px-4 py-2 text-sm hover:bg-gray-100 w-full text-left"
                        >
                          {sub.label}
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Auth Buttons + Mobile Menu */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button
            onClick={() => router.push("/login")}
            variant="ghost"
            className="text-primary hover:bg-primary hover:text-white rounded-full"
          >
            Login
          </Button>

          <Button
            onClick={() => router.push("/signup")}
            size="sm"
            className="bg-primary text-background hover:bg-background hover:text-primary rounded-full"
          >
            Join Us Now
          </Button>

          {/* Mobile Nav Trigger */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <button className="md:hidden p-2">
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-4">
              <SheetHeader>
                <SheetTitle className="text-lg font-bold">Menu</SheetTitle>
              </SheetHeader>

              <nav className="mt-6 flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <div key={index} className="flex flex-col">
                    <button
                      onClick={() => {
                        setOpenMenu(openMenu === index ? null : index);
                        handleNavigate(item.href || "#");
                        if (item.submenu) {
                        } else {
                        }
                      }}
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

                    {/* Dropdown inside side sheet */}
                    <AnimatePresence>
                      {openMenu === index && item.submenu && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="ml-4 flex flex-col gap-1 overflow-hidden"
                        >
                          {item.submenu.map((sub, subIndex) => (
                            <button
                              key={subIndex}
                              onClick={() => handleNavigate(sub.href || "#")}
                              className="block py-2 px-2 text-sm hover:bg-gray-100 rounded-md text-left"
                            >
                              {sub.label}
                            </button>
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
      </div>
    </header>
  );
}

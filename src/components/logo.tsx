"use client";

import Link from "next/link";
import { useSidebar } from "./ui/sidebar";
import Image from "next/image";
import { useRouter } from "next/navigation";

const companies = [
  {
    name: "Flow Oil & Gas Services LTD",
    logo: "/assets/hidaya-logo.jpeg",
  },
];

export function Logo() {
  let state;
  let inSidebar = true;
  const router = useRouter();

  try {
    ({ state } = useSidebar());
  } catch (e) {
    state = "expanded";
    inSidebar = false;
  }

  return (
    <Link
      href="/"
      className="flex items-center gap-3 group"
      aria-label="Back to homepage"
      data-state={state}
    >
      {/* Desktop / Sidebar view */}
      <div className="hidden sm:flex flex-col items-center">
        {/* Logos Row */}
        <div className="flex gap-4">
          {companies.map((c, i) => (
            <Image
              key={i}
              src={c.logo}
              width={40}
              height={40}
              alt={`${c.name} logo`}
              className="rounded-full shadow-md hover:scale-105 transition-transform"
            />
          ))}
        </div>

        {/* Company Titles */}
        <div className="text-center mt-2">
          <h1 className="text-base font-bold text-primary">
            Hidayatus-sibyan Academy
          </h1>
        </div>
      </div>

      {/* Mobile view (compact single logo) */}
      <div
        className="sm:hidden flex items-center justify-center rounded-full overflow-hidden shadow-md"
        onClick={() => router.push("/")}
      >
        <Image
          src={"/assets/flow.png"} // 👈 combine flow+next into one favicon-style logo
          width={40}
          height={40}
          alt="Group logo"
        />
        <Image
          src={"/assets/next.png"} // 👈 combine flow+next into one favicon-style logo
          width={40}
          height={40}
          alt="Group logo"
        />
      </div>
    </Link>
  );
}

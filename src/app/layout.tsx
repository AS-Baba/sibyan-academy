"use client";

import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import SplashScreen from "@/components/SplashScreen";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  // Routes where TopBar, Navbar, Footer & chat should be hidden
  const hideLayout = pathname === "/login" || pathname === "/signup";

  //  Inject Tawk.to widget
  useEffect(() => {
    if (!hideLayout) {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.src = "https://embed.tawk.to/68c778aa312e381925a203d5/1j55iumnj";
      script.charset = "UTF-8";
      script.setAttribute("crossorigin", "*");
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, [hideLayout]);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {loading ? (
          <SplashScreen onFinish={() => setLoading(false)} />
        ) : (
          <>
            {!hideLayout && <TopBar />}
            {!hideLayout && <Navbar />}
            {children}
            {!hideLayout && <Footer />}
            <Toaster />
          </>
        )}
      </body>
    </html>
  );
}

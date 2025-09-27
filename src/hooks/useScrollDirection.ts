"use client";
import { useEffect, useState } from "react";

export function useScrollDirection() {
  const [showTopBar, setShowTopBar] = useState(true);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > lastY) {
        setShowTopBar(false); // scrolling down → hide topbar
      } else {
        setShowTopBar(true); // scrolling up → show topbar
      }
      setLastY(window.scrollY);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return showTopBar;
}

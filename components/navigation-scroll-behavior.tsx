"use client";

import { useEffect } from "react";

export function NavigationScrollBehavior() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".floating-header");
    if (!header) return;

    let previousY = window.scrollY;
    const updateVisibility = () => {
      const currentY = window.scrollY;
      if (currentY < 80 || currentY < previousY - 4) {
        header.classList.remove("is-hidden");
      } else if (currentY > previousY + 4 && currentY > 120) {
        header.classList.add("is-hidden");
      }
      previousY = currentY;
    };
    const revealOnFocus = () => header.classList.remove("is-hidden");

    window.addEventListener("scroll", updateVisibility, { passive: true });
    header.addEventListener("focusin", revealOnFocus);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      header.removeEventListener("focusin", revealOnFocus);
    };
  }, []);

  return null;
}

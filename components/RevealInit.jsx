"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    document.querySelectorAll(".rv,.rv-print").forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });

    window.scrollTo(0, 0);

    return () => io.disconnect();
  }, [pathname]);

  return null;
}

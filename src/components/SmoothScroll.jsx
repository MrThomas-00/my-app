"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.2,
      wheelMultiplier: 1,
      infinite: false,
    });

    let rafId = 0;
    let refreshFrame1 = 0;
    let refreshFrame2 = 0;
    let refreshTimer = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    const refreshAfterLoader = () => {
      cancelAnimationFrame(refreshFrame1);
      cancelAnimationFrame(refreshFrame2);
      window.clearTimeout(refreshTimer);

      lenis.resize();

      refreshFrame1 = requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh(true);

        refreshFrame2 = requestAnimationFrame(() => {
          lenis.resize();
          ScrollTrigger.refresh(true);
        });
      });

      // لودر سه‌بعدی بعد از ارسال رویداد هم یک ترنزیشن خروج دارد؛
      // یک بار دیگر بعد از حذف کامل آن، اندازه‌ها و نقاط اسکرول را تازه می‌کنیم.
      refreshTimer = window.setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh(true);
      }, 1200);
    };

    window.addEventListener("siryx:loader-complete", refreshAfterLoader);

    // اگر لودر قبلاً در همین نشست نمایش داده شده باشد، اندازه‌ها را پس از mount تازه کن.
    if (document.documentElement.getAttribute("data-loader") === "done") {
      refreshAfterLoader();
    }

    return () => {
      window.removeEventListener("siryx:loader-complete", refreshAfterLoader);
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(refreshFrame1);
      cancelAnimationFrame(refreshFrame2);
      window.clearTimeout(refreshTimer);
      lenis.destroy();
    };
  }, []);

  return children;
}

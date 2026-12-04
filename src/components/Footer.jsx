"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * فوتر انیمیشنی SIRYX
 *
 * - خط نورانی بالای فوتر که از وسط به دو طرف کشیده می‌شود
 * - تیتر دعوت به همکاری با ظاهر شدن خط‌به‌خط (محو → واضح)، دکمه‌ی مغناطیسی و کپی ایمیل
 * - ستون‌های لینک، ساعت زنده‌ی تهران
 * - اسم غول‌پیکر SIRYX با نورِ متحرک که حروف را روشن می‌کند و دنبال ماوس می‌آید
 * - ذرات نورانی که از پایین بالا می‌روند (مثل برگ‌های هیرو)
 *
 * همه‌ی رنگ‌ها از متغیرهای CSS خوانده می‌شوند، پس با تم (بنفش/لیمویی/روشن) خودکار عوض می‌شود:
 *   --color-primary / --color-bg / --color-secondary / --color-border / --color-text / --color-on-primary
 *
 * استفاده (src/app/layout.js، بعد از {children}):
 *   import Footer from "@/components/Footer";
 *   <Footer />
 *
 * فوتر id="contact" دارد؛ دکمه‌ی «باهامون حرف بزن» هدر می‌تواند به #contact لینک شود.
 */

const defaultLinks = [
  { label: "خانه", href: "/" },
  { label: "کارهامون", href: "#portfolio" },
  { label: "درباره‌مون", href: "#about" },
  { label: "وبلاگ", href: "/blog" },
];

const defaultSocials = [
  { label: "GitHub", href: "#" },
  { label: "Telegram", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const ArrowUpRight = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

// ویژگی‌های مشترک سه لایه‌ی اسم غول‌پیکر (پر، کلیپ نور، خط دور)
const wmText = {
  x: 500,
  y: 178,
  textAnchor: "middle",
  fontSize: 190,
  textLength: 980,
  lengthAdjust: "spacingAndGlyphs",
  className: "font-michroma",
};

export default function Footer({
  email = "hello@siryx.dev",
  links = defaultLinks,
  socials = defaultSocials,
  city = "تهران، ایران",
  makers = "SIR و th0mas",
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);

  const year = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());

  // ---------- ساعت زنده‌ی تهران ----------
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Tehran",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  // ---------- کپی ایمیل ----------
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  // ---------- انیمیشن‌های GSAP ----------
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      gsap.set(root.querySelector("[data-wipe]"), { attr: { y: 0 } });
      return;
    }

    const cleanups = [];

    const ctx = gsap.context(() => {
      const fire = (trigger, start = "top 85%") => ({ trigger, start });

      // خط نورانی بالا + هاله‌ای که به پایین پخش می‌شود
      gsap.fromTo(
        "[data-topline]",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.3, ease: "power3.out", scrollTrigger: fire(root, "top 92%") }
      );
      gsap.fromTo(
        "[data-tophaze]",
        { opacity: 0 },
        { opacity: 1, duration: 1.6, delay: 0.5, ease: "power2.out", scrollTrigger: fire(root, "top 92%") }
      );

      // تیتر دعوت: هر خط از زیر می‌آید، محو → واضح
      gsap.fromTo(
        "[data-line] > span",
        { yPercent: 115, filter: "blur(12px)" },
        {
          yPercent: 0,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.14,
          scrollTrigger: fire("[data-cta]", "top 80%"),
        }
      );
      gsap.fromTo(
        "[data-cta-fade]",
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.35,
          scrollTrigger: fire("[data-cta]", "top 80%"),
        }
      );

      // ستون‌ها
      gsap.fromTo(
        "[data-col]",
        { autoAlpha: 0, y: 44, filter: "blur(8px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: fire("[data-cols]", "top 88%"),
        }
      );

      // اسم غول‌پیکر: از پایین بالا کشیده می‌شود
      gsap.fromTo(
        "[data-wipe]",
        { attr: { y: 200 } },
        { attr: { y: 0 }, duration: 1.5, ease: "power4.out", scrollTrigger: fire("[data-wm]", "top 95%") }
      );

      // نورِ متحرک روی حروف: بدون ماوس خودش رفت‌وبرگشت می‌کند، با ماوس دنبال نشانگر می‌آید
      const wm = root.querySelector("[data-wm]");
      const spotP = root.querySelector("[data-spot-ptr]");
      gsap.set(spotP, { opacity: 0 });
      gsap.fromTo(
        "[data-spot-idle]",
        { attr: { cx: 40 } },
        { attr: { cx: 960 }, duration: 6.5, ease: "sine.inOut", repeat: -1, yoyo: true }
      );

      const onMove = (e) => {
        const r = wm.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 1000;
        const y = ((e.clientY - r.top) / r.height) * 200;
        gsap.to(spotP, { attr: { cx: x, cy: y }, duration: 0.35, ease: "power3.out", overwrite: "auto" });
      };
      const onEnter = () => gsap.to(spotP, { opacity: 1, duration: 0.4 });
      const onLeave = () => gsap.to(spotP, { opacity: 0, duration: 0.5 });
      wm.addEventListener("pointermove", onMove);
      wm.addEventListener("pointerenter", onEnter);
      wm.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        wm.removeEventListener("pointermove", onMove);
        wm.removeEventListener("pointerenter", onEnter);
        wm.removeEventListener("pointerleave", onLeave);
      });

      // دکمه‌ی مغناطیسی
      const wrap = root.querySelector("[data-magnet]");
      const btn = root.querySelector("[data-magnet-btn]");
      const onMag = (e) => {
        const r = wrap.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        gsap.to(btn, { x: dx * 0.28, y: dy * 0.4, duration: 0.4, ease: "power3.out" });
      };
      const onMagLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
      wrap.addEventListener("pointermove", onMag);
      wrap.addEventListener("pointerleave", onMagLeave);
      cleanups.push(() => {
        wrap.removeEventListener("pointermove", onMag);
        wrap.removeEventListener("pointerleave", onMagLeave);
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  // ---------- ذرات نورانی که بالا می‌روند ----------
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    const c = canvas.getContext("2d");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let visible = false;
    let parts = [];

    const readColor = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim() || "#8b7cff";

    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = root.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    const spawn = () =>
      parts.push({
        x: Math.random() * w,
        y: h + 8,
        vy: 14 + Math.random() * 30,
        r: 0.8 + Math.random() * 2,
        life: 6 + Math.random() * 6,
        age: 0,
        ph: Math.random() * Math.PI * 2,
        fl: 1 + Math.random() * 2,
        color: readColor(),
      });

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (parts.length < 55 && Math.random() < 0.22) spawn();

      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);

      parts = parts.filter((p) => (p.age += dt) < p.life);
      for (const p of parts) {
        p.ph += dt * p.fl;
        p.y -= p.vy * dt;
        p.x += Math.sin(p.ph) * 14 * dt;
        const env = Math.sin(Math.PI * (p.age / p.life));
        c.globalAlpha = Math.max(0, env * (0.5 + 0.5 * Math.sin(p.ph * 2)));
        c.fillStyle = p.color;
        c.shadowColor = p.color;
        c.shadowBlur = p.r * 6;
        c.beginPath();
        c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        c.fill();
      }
      c.globalAlpha = 1;
    };

    fit();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "80px" });
    io.observe(root);
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <footer
      ref={rootRef}
      id="contact"
      dir="rtl"
      className="relative isolate overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      <style>{`
        @keyframes ft-spin { to { transform: rotate(360deg); } }
        @keyframes ft-pulse { 0% { transform: scale(1); opacity: .65 } 100% { transform: scale(2.8); opacity: 0 } }
        @keyframes ft-arrow {
          0% { transform: translateY(0); opacity: 1 }
          45% { transform: translateY(-130%); opacity: 0 }
          55% { transform: translateY(130%); opacity: 0 }
          100% { transform: translateY(0); opacity: 1 }
        }
        @keyframes ft-blob {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1) }
          50% { transform: translate3d(4%, -7%, 0) scale(1.14) }
        }
        @media (prefers-reduced-motion: reduce) { .ft-anim { animation: none !important; } }
      `}</style>

      {/* ---------- پس‌زمینه ---------- */}
      <div
        aria-hidden="true"
        className="ft-anim pointer-events-none absolute -bottom-48 left-1/2 -z-10 h-[30rem] w-[64rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-primary)_24%,transparent),transparent)] blur-2xl [animation:ft-blob_13s_ease-in-out_infinite]"
      />
      <div
        aria-hidden="true"
        className="ft-anim pointer-events-none absolute -left-32 top-1/3 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-primary)_14%,transparent),transparent)] blur-2xl [animation:ft-blob_17s_ease-in-out_-6s_infinite]"
      />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" />

      {/* خط نورانی بالا */}
      <div
        aria-hidden="true"
        data-tophaze
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-primary)_16%,transparent),transparent)] [mask-image:linear-gradient(90deg,transparent,black_20%,black_80%,transparent)]"
      />
      <div
        aria-hidden="true"
        data-topline
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-primary),transparent)] [box-shadow:0_6px_26px_2px_color-mix(in_srgb,var(--color-primary)_45%,transparent)]"
      />

      {/* ---------- دعوت به همکاری ---------- */}
      <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8">
        <div data-cta className="flex flex-col items-center text-center">
          <p
            data-cta-fade
            dir="ltr"
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] opacity-80"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="ft-anim absolute inset-0 rounded-full bg-[var(--color-primary)] [animation:ft-pulse_1.8s_ease-out_infinite]" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
            </span>
            Available for new projects
          </p>

          <h2 className="mt-8 font-lalezar text-5xl leading-[1.4] sm:text-6xl md:text-7xl">
            <span data-line className="block overflow-hidden py-2">
              <span className="block">پروژه‌ای تو ذهنته؟</span>
            </span>
            <span data-line className="block overflow-hidden py-2">
              <span className="block text-[var(--color-primary)] [text-shadow:0_0_50px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]">
                بیا بسازیمش.
              </span>
            </span>
          </h2>

          <p data-cta-fade className="mt-6 max-w-xl leading-8 opacity-70">
            از یه ایده‌ی خام شروع می‌کنیم و کنار هم بهش شکل می‌دیم؛ فقط یه پیام بده.
          </p>

          <div data-cta-fade className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <div data-magnet className="p-3">
              <a
                data-magnet-btn
                href={`mailto:${email}`}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[var(--color-primary)] px-8 py-4 font-bold text-[var(--color-on-primary)] [box-shadow:0_0_50px_-8px_var(--color-primary)] transition-shadow duration-500 hover:[box-shadow:0_0_80px_-4px_var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-right scale-x-0 bg-[color-mix(in_srgb,var(--color-primary)_65%,white)] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <span className="relative z-10">باهامون حرف بزن</span>
                <ArrowUpRight className="relative z-10 h-5 w-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-12" />
              </a>
            </div>

            <button
              type="button"
              onClick={copyEmail}
              className="group inline-flex items-center gap-3 rounded-full border-[1.5px] border-[var(--color-border)] px-6 py-4 transition-colors duration-300 hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              aria-live="polite"
            >
              <span dir="ltr" className="font-mono text-sm tracking-wide">
                {copied ? "Copied ✓" : email}
              </span>
              <span className="text-xs opacity-60 transition-opacity group-hover:opacity-100">
                {copied ? "کپی شد" : "کپی"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ---------- ستون‌ها ---------- */}
      <div
        data-cols
        className="mx-auto mt-28 grid max-w-6xl gap-12 border-t border-[var(--color-border)] px-4 pt-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8"
      >
        {/* برند + ساعت */}
        <div data-col>
          <p dir="ltr" className="font-michroma text-3xl tracking-wide">
            SIRYX
            <span className="text-[var(--color-primary)] [text-shadow:0_0_24px_color-mix(in_srgb,var(--color-primary)_60%,transparent)]">.</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-7 opacity-70">
            ما فقط نمی‌سازیم، اثر می‌ذاریم. از ایده تا اجرا کنارتیم.
          </p>

          <div className="mt-6 inline-flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-secondary)] px-5 py-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="ft-anim absolute inset-0 rounded-full bg-[var(--color-primary)] [animation:ft-pulse_2s_ease-out_infinite]" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
            </span>
            <div className="leading-tight">
              <p className="text-xs opacity-60">وقت تهران</p>
              <p className="mt-1 font-mono text-lg tabular-nums" dir="ltr" suppressHydrationWarning>
                {time || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* ناوبری */}
        <nav data-col aria-label="ناوبری فوتر">
          <p dir="ltr" className="font-mono text-xs uppercase tracking-[0.25em] opacity-50">
            Navigate
          </p>
          <ul className="mt-5 space-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="group relative inline-block py-1 opacity-80 transition-opacity hover:opacity-100">
                  {l.label}
                  <span className="absolute -bottom-0.5 right-0 h-px w-full origin-right scale-x-0 bg-[var(--color-primary)] transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* شبکه‌های اجتماعی */}
        <div data-col>
          <p dir="ltr" className="font-mono text-xs uppercase tracking-[0.25em] opacity-50">
            Social
          </p>
          <ul className="mt-5 space-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="group inline-flex items-center gap-2 py-1 opacity-80 transition-opacity hover:opacity-100"
                >
                  <span className="relative">
                    {s.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[var(--color-primary)] transition-transform duration-500 group-hover:scale-x-100" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 -translate-x-1 translate-y-1 text-[var(--color-primary)] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* تماس */}
        <div data-col>
          <p dir="ltr" className="font-mono text-xs uppercase tracking-[0.25em] opacity-50">
            Contact
          </p>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={`mailto:${email}`}
                dir="ltr"
                className="inline-block py-1 font-mono text-sm opacity-80 transition-opacity hover:text-[var(--color-primary)] hover:opacity-100"
              >
                {email}
              </a>
            </li>
            <li className="py-1 opacity-80">{city}</li>
          </ul>
        </div>
      </div>

      {/* ---------- اسم غول‌پیکر با نورِ متحرک ---------- */}
      <div className="mx-auto mt-16 max-w-[110rem] px-4 sm:px-6 lg:px-8">
        <svg
          data-wm
          viewBox="0 0 1000 200"
          className="block w-full cursor-crosshair select-none"
          role="img"
          aria-label="SIRYX"
        >
          <defs>
            <linearGradient id="ft-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--color-text)", stopOpacity: 0.3 }} />
              <stop offset="1" style={{ stopColor: "var(--color-text)", stopOpacity: 0.02 }} />
            </linearGradient>
            <radialGradient id="ft-spot">
              <stop offset="0" style={{ stopColor: "var(--color-primary)", stopOpacity: 1 }} />
              <stop offset="1" style={{ stopColor: "var(--color-primary)", stopOpacity: 0 }} />
            </radialGradient>
            <clipPath id="ft-letters">
              <text {...wmText}>SIRYX</text>
            </clipPath>
            <clipPath id="ft-wipe">
              <rect data-wipe x="0" y="200" width="1000" height="200" />
            </clipPath>
          </defs>

          <g clipPath="url(#ft-wipe)">
            <text {...wmText} fill="url(#ft-fill)">SIRYX</text>

            {/* نور فقط روی حروف دیده می‌شود */}
            <g clipPath="url(#ft-letters)">
              <circle data-spot-idle cx="40" cy="110" r="230" fill="url(#ft-spot)" />
              <circle data-spot-ptr cx="500" cy="100" r="190" fill="url(#ft-spot)" />
            </g>

            <text
              {...wmText}
              fill="none"
              strokeWidth="1"
              style={{ stroke: "var(--color-text)", strokeOpacity: 0.14 }}
            >
              SIRYX
            </text>
          </g>
        </svg>
      </div>

      {/* ---------- نوار پایین ---------- */}
      <div className="relative border-t border-[var(--color-border)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:px-6 md:flex-row lg:px-8">
          <p className="opacity-60">© {year} SIRYX. همه‌ی حقوق محفوظ است.</p>

          <p className="opacity-60">
            ساخته‌شده با <span className="text-[var(--color-primary)]">♥</span> توسط{" "}
            <span dir="ltr" className="font-mono">{makers}</span>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="بازگشت به بالای صفحه"
            className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-[var(--color-border)] transition-colors duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="ft-anim h-5 w-5 group-hover:[animation:ft-arrow_0.9s_ease-in-out_infinite]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

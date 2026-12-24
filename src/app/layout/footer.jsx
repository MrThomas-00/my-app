
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const defaultLinks = [
  { label: "خانه", href: "/" },
  { label: "کارهامون", href: "/projects" },
  { label: "درباره ما", href: "/about" },
  { label: "وبلاگ", href: "/blog" },
];

const defaultTelegramBot = "https://t.me/siryxbot";
const defaultTelegram = "https://t.me/unkn0wn_name";

function ArrowIcon({ className = "" }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}><path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ContactIcon({ type }) {
  if (type === "bot") return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5"><rect x="4" y="7" width="16" height="13" rx="4" stroke="currentColor" strokeWidth="1.6" /><path d="M12 3v4M9 13h.01M15 13h.01M9 17h6M2 12h2m16 0h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
  if (type === "telegram") return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5"><path d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="m10.1 13.9 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Footer({
  email = "hello@siryx.dev",
  links = defaultLinks,
  telegramBot = defaultTelegramBot,
  telegram = defaultTelegram,
  telegramUsername = "@unkn0wn_name",
  makers = "SIRYX",
}) {
  const [year, setYear] = useState("");
  const [copied, setCopied] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [logoPointer, setLogoPointer] = useState({ x: -200, y: -200 });

  useEffect(() => {
    setYear(new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date()));

    const footer = document.getElementById("contact");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const contacts = [
    { type: "bot", number: "01", title: "ربات تلگرام", detail: "برای ثبت درخواست و شروع همکاری", href: telegramBot, external: true },
    { type: "telegram", number: "02", title: "ارتباط مستقیم", detail: telegramUsername, href: telegram, external: true },
    { type: "email", number: "03", title: "ایمیل", detail: email, href: `mailto:${email}`, external: false },
  ];

  return (
    <footer id="contact" dir="rtl" className="relative isolate overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]">
      {footerVisible && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-5 z-50 flex items-center gap-2 text-[10px] text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)] sm:right-8"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/90 shadow-lg backdrop-blur transition-all hover:border-[var(--color-primary)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5m-7 7 7-7 7 7" />
            </svg>
          </span>
          <span className="whitespace-nowrap">بازگشت به بالا</span>
        </button>
      )}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-30 [[data-theme='light']_&]:opacity-60 [mask-image:linear-gradient(to_top,rgba(0,0,0,1)_0%,rgba(0,0,0,0.5)_20%,rgba(0,0,0,0.2)_40%,rgba(0,0,0,0)_100%)]">
        <svg
          className="h-full w-full"
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="cube-pattern"
              width="180"
              height="156"
              patternUnits="userSpaceOnUse"
            >
              <g
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              >
                <path d="M90 0 L180 52 L90 104 L0 52 Z" />
                <path d="M0 52 L90 104 L90 156 L0 104 Z" />
                <path d="M90 104 L180 52 L180 104 L90 156 Z" />
              </g>
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill="url(#cube-pattern)" />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)]" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute -top-56 right-[-8rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_13%,transparent),transparent_68%)] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-18rem] left-[-10rem] -z-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_10%,transparent),transparent_68%)] blur-3xl" />

      <div className="mx-auto max-w-[1500px] px-5 pb-6 pt-16 sm:px-8 sm:pt-24 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <section>
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <span className="h-px w-9 bg-[var(--color-primary)]" />
              <span dir="ltr" className="font-mono text-[10px] tracking-[0.28em] text-[var(--color-muted)]">SIRYX / STUDIO</span>
              <span className="rounded-full border border-[var(--color-border)] px-3 py-1 text-[10px] text-[var(--color-muted)]">در دسترس برای همکاری</span>
            </div>

            <h2 className="max-w-3xl text-[clamp(1.8rem,4.2vw,3.8rem)] font-black leading-[1.35] tracking-tight">
              ایده بعدی <span className="text-[var(--color-primary)]">از اینجا شروع می‌شه.</span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[var(--color-muted)] sm:text-base">
              یه ایده، یه سؤال یا یک پروژه تازه داری؟ درباره‌ش حرف بزنیم؛ شاید شروع یک همکاری خوب همین‌جا باشه.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <div className="flex w-full flex-row items-stretch gap-2 sm:w-auto sm:items-center sm:gap-3">
                <Link
                  href={telegramBot}
                  className="group inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--color-primary)] px-3 py-3 text-xs font-vazirmatn font-bold text-[var(--color-on-primary)] shadow-[0_8px_24px_-12px_var(--color-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_var(--color-primary)] sm:min-h-13 sm:flex-none sm:rounded-full sm:px-6 sm:text-sm md:min-h-14 md:px-7"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 shrink-0 text-[var(--color-on-primary)] transition-transform duration-300 group-hover:translate-x-1 sm:size-[18px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                  <span>ارتباط با ما</span>
                </Link>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-secondary)] px-3 py-3 text-xs font-vazirmatn font-semibold text-[var(--color-text)] transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-[color-mix(in_srgb,var(--color-primary)_9%,var(--color-secondary))] sm:min-h-13 sm:flex-none sm:rounded-full sm:px-6 sm:text-sm md:min-h-14 md:px-7"
                >
                  <span dir="ltr">{copied ? "Copied ✓" : "کپی ایمیل"}</span>
                </button>
              </div>
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-end justify-between border-b border-[var(--color-border)] pb-4">
              <div><p className="text-lg font-bold">راه‌های ارتباطی</p><p className="mt-1 text-xs text-[var(--color-muted)]">یکی رو انتخاب کن، منتظرتیم.</p></div>
              <span dir="ltr" className="font-mono text-[10px] tracking-widest text-[var(--color-muted)]">CONTACT / 03</span>
            </div>

            <div className="divide-y divide-[var(--color-border)]">
              {contacts.map((item) => (
                <a key={item.number} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className="group flex items-center gap-4 py-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-secondary)] text-[var(--color-primary)] transition-colors duration-300 group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-on-primary)]"><ContactIcon type={item.type} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2"><span className="text-sm font-bold">{item.title}</span><span dir="ltr" className="font-mono text-[9px] text-[var(--color-muted)]">{item.number}</span></span>
                    <span dir={item.type === "email" || item.type === "telegram" ? "ltr" : "rtl"} className="mt-1 block truncate text-xs text-[var(--color-muted)]">{item.detail}</span>
                  </span>
                  <ArrowIcon className="h-4 w-4 shrink-0 text-[var(--color-muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-primary)]" />
                </a>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-20 border-t border-[var(--color-border)] pt-7">
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <span dir="ltr" className="font-mono text-xs tracking-[0.2em] text-[var(--color-muted)]">EXPLORE</span>
              {links.map((item) => <Link key={item.label} href={item.href} className="text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]">{item.label}</Link>)}
            </div>
            <p className="text-xs text-[var(--color-muted)]">ما فقط نمی‌سازیم، اثر می‌ذاریم.</p>
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden border-b border-[var(--color-border)] pb-1">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-primary)_10%,transparent),transparent)]" />

          <div
            className="relative"
            onMouseMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              setLogoPointer({
                x: ((event.clientX - rect.left) / rect.width) * 100,
                y: ((event.clientY - rect.top) / rect.height) * 100,
              });
            }}
            onMouseLeave={() => setLogoPointer({ x: -200, y: -200 })}
          >
            <p dir="ltr" className="select-none text-center font-michroma text-[clamp(4.2rem,17.8vw,17rem)] leading-[0.82] tracking-[-0.09em] text-[var(--color-text)] opacity-[0.12]">SIRYX</p>

            <p
              aria-hidden="true"
              dir="ltr"
              className="pointer-events-none absolute inset-0 select-none text-center font-michroma text-[clamp(4.2rem,17.8vw,17rem)] leading-[0.82] tracking-[-0.09em] text-[var(--color-primary)]"
              style={{
                WebkitMaskImage: `radial-gradient(circle 125px at ${logoPointer.x}% ${logoPointer.y}%, black 0%, transparent 100%)`,
                maskImage: `radial-gradient(circle 125px at ${logoPointer.x}% ${logoPointer.y}%, black 0%, transparent 100%)`,
              }}
            >
              SIRYX
            </p>
          </div>

          <p dir="ltr" className="absolute inset-x-0 bottom-5 text-center font-mono text-[9px] tracking-[0.35em] text-[var(--color-primary)] opacity-80">DIGITAL STUDIO</p>
        </div>

        <div className="relative border-t border-[var(--color-border)] px-4 py-6 sm:px-8">
          <div className="flex flex-col items-center justify-center gap-2.5 text-center sm:flex-row sm:gap-8">
            <p className="flex items-center justify-center gap-2 font-vazirmatn text-[11px] font-medium leading-6 tracking-[0.01em] text-[var(--color-muted)] sm:text-xs">
              <span>ساخته‌شده با</span>
              <svg
                viewBox="0 0 32 32"
                className="footer-heart h-[19px] w-[19px] shrink-0 text-[var(--color-primary)]"
                role="img"
                aria-label="عشق"
              >
                <defs>
                  <linearGradient id="footer-heart-gradient" x1="5" y1="4" x2="27" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="var(--color-primary)" />
                    <stop offset="1" stopColor="color-mix(in srgb, var(--color-primary) 68%, #B94B2C)" />
                  </linearGradient>
                </defs>
                <path
                  d="M16 27.2 5.2 17.1C-1.1 10.8 7.8 1.8 14.1 8.1L16 10l1.9-1.9c6.3-6.3 15.2 2.7 8.9 9L16 27.2Z"
                  fill="url(#footer-heart-gradient)"
                />
                <path
                  d="M8.1 10.8c.5-2.1 2.8-3.2 4.7-2.5"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity=".72"
                />
              </svg>
              <span>و دقت، توسط تیم</span>
              <span dir="ltr" className="font-michroma text-[10px] font-semibold tracking-[0.2em] text-[var(--color-primary)]">{makers}</span>
            </p>
            <p className="whitespace-nowrap font-vazirmatn text-[10px] font-medium leading-6 text-[var(--color-muted)] sm:text-[11px]">
              © {year || "۱۴۰۵"} SIRYX تمامی حقوق محفوظ است.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

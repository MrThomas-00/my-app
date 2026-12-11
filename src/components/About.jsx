"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* Exact 4×2 set from the reference */
const SKILLS = [
  { name: "React", icon: "react" },
  { name: "Tailwind", icon: "tailwind" },
  { name: "GSAP", icon: "gsap" },
  { name: "UI/UX", icon: "uiux" },
  { name: "JavaScript", icon: "js" },
  { name: "TypeScript", icon: "ts" },
  { name: "Node.js", icon: "node" },
  { name: "Figma", icon: "figma" },
];

const TEAM = [
  {
    name: "سام",
    role: "Frontend Developer",
    bio: "عاشق ساخت رابط‌های دقیق و تجربه‌های تعاملی؛ از جزئیات انیمیشن تا حس نهایی محصول.",
    image: "/images/team/sam.jpg",
    socials: {
      github: "https://github.com",
      telegram: "https://t.me/unkn0wn_name",
      discord: "#",
    },
  },
  {
    name: "سیاوش",
    role: "Fullstack Developer",
    bio: "از منطق بک‌اند تا جزئیات فرانت؛ محصول رو طوری می‌سازه که هم سریع باشه هم مقیاس‌پذیر.",
    image: "/images/team/siavash.jpg",
    socials: {
      github: "https://github.com",
      telegram: "https://t.me/unkn0wn_name",
      discord: "#",
    },
  },
];

const STEPS = [
  { icon: "consult", label: "مشاوره و بررسی ایده" },
  { icon: "design", label: "طراحی و برنامه‌ریزی" },
  { icon: "dev", label: "توسعه و پیاده‌سازی" },
  { icon: "deliver", label: "تحویل و پشتیبانی" },
];

function SkillIcon({ type }) {
  const c = { viewBox: "0 0 24 24", className: "size-[18px]", fill: "none", "aria-hidden": true };

  switch (type) {
    case "react":
      return (
        <svg {...c}>
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke="currentColor" strokeWidth="1.35" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke="currentColor" strokeWidth="1.35" transform="rotate(120 12 12)" />
        </svg>
      );
    case "tailwind":
      return (
        <svg {...c} fill="currentColor">
          <path d="M12 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.1-1.8 3.4-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2.2 4.3 2.2 2.7 0 4.4-1.3 5-4-1 1.3-2.1 1.8-3.4 1.5-.8-.2-1.3-.7-1.9-1.3C15.4 7.2 14.3 6 12 6Zm-5 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.1-1.8 3.4-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2.2 4.3 2.2 2.7 0 4.4-1.3 5-4-1 1.3-2.1 1.8-3.4 1.5-.8-.2-1.3-.7-1.9-1.3C10.4 13.2 9.3 12 7 12Z" />
        </svg>
      );
    case "gsap":
      return (
        <svg {...c}>
          <path d="M4.5 17c2.8-6.2 5.4-9.2 7.5-9.2S16.7 10.8 19.5 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="7.8" r="1.8" fill="currentColor" />
        </svg>
      );
    case "js":
      return (
        <svg {...c} fill="currentColor">
          <path d="M4 3h16v18H4V3Zm9.1 13.1c0 1.7-1 2.8-2.8 2.8-1.4 0-2.4-.7-2.9-1.7l1.4-.9c.3.6.7.9 1.3.9.7 0 1.1-.3 1.1-1.1V11h1.9v5.1Zm4.9 2.8c-1.7 0-2.9-.9-3.4-2l1.4-.9c.3.7.8 1.1 1.7 1.1.7 0 1.2-.3 1.2-.9 0-.6-.5-.9-1.5-1.3-1.7-.6-2.9-1.4-2.9-3.2 0-1.6 1.2-2.8 3-2.8 1.3 0 2.3.5 3 1.7l-1.4.9c-.3-.6-.7-.9-1.4-.9-.6 0-1 .3-1 .8 0 .6.4.9 1.5 1.3 1.8.6 2.9 1.5 2.9 3.3 0 1.8-1.4 2.9-3.1 2.9Z" />
        </svg>
      );
    case "ts":
      return (
        <svg {...c} fill="currentColor">
          <path d="M3 3h18v18H3V3Zm9.2 5.1H7.6v1.6h2v7.3h2v-7.3h2.2V8.1Zm5 4c-.3-.2-.7-.3-1.3-.3-.6 0-1 .3-1 .7 0 .4.3.6 1.1.9 1.4.4 2.1 1.1 2.1 2.3 0 1.4-1.1 2.4-3 2.4-1.2 0-2.2-.4-2.9-.9l.9-1.3c.5.4 1.1.7 1.9.7.7 0 1.1-.3 1.1-.7 0-.4-.3-.6-1.1-.9-1.4-.5-2.2-1.1-2.2-2.4 0-1.4 1.1-2.3 2.8-2.3 1.1 0 2 .3 2.6.8l-.9 1.3Z" />
        </svg>
      );
    case "node":
      return (
        <svg {...c} fill="currentColor">
          <path d="M12 2.1 4.4 6.4v11.2L12 21.9l7.6-4.3V6.4L12 2.1Zm0 2.2 5.1 2.9v7.8L12 17.9l-5.1-2.9V7.2L12 4.3Z" />
        </svg>
      );
    case "figma":
      return (
        <svg {...c} fill="currentColor">
          <path d="M8.5 2A3.5 3.5 0 0 0 5 5.5 3.5 3.5 0 0 0 8.5 9H12V2H8.5ZM12 9H8.5A3.5 3.5 0 0 0 5 12.5 3.5 3.5 0 0 0 8.5 16H12V9ZM12 16H8.5A3.5 3.5 0 1 0 12 19.5V16ZM12 2h3.5A3.5 3.5 0 0 1 19 5.5 3.5 3.5 0 0 1 15.5 9H12V2ZM15.5 9A3.5 3.5 0 1 1 12 12.5V9h3.5Z" />
        </svg>
      );
    default:
      return (
        <svg {...c}>
          <rect x="3.5" y="4.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 18.5v1.5h8v-1.5M9.5 10h5M9.5 13h3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}

function StepIcon({ type }) {
  const p = {
    viewBox: "0 0 48 48",
    className: "size-11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.45,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (type === "consult") {
    return (
      <svg {...p}>
        <path d="M14 30c-3.2-1.6-5-4.2-5-7.4C9 16.4 14 12 20.5 12S32 16.4 32 22.6c0 3.2-1.8 5.8-5 7.4v3.2l-4.2-2.2H20.5" />
        <path d="M18 22.5h7M18 26h4" />
      </svg>
    );
  }
  if (type === "design") {
    return (
      <svg {...p}>
        <path d="M12 34 30.5 15.5a4 4 0 0 1 5.6 5.6L17.6 39.6H12V34Z" />
        <path d="m28.5 17.5 5.6 5.6M16 38h8" />
      </svg>
    );
  }
  if (type === "dev") {
    return (
      <svg {...p}>
        <path d="m16 16-8 8 8 8M32 16l8 8-8 8M27 12l-6 24" />
      </svg>
    );
  }
  return (
    <svg {...p}>
      <path d="M24 10v20M24 30l-7-5M24 30l7-5" />
      <path d="M14 36h20" />
      <circle cx="24" cy="10" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SocialIcon({ type }) {
  const p = {
    viewBox: "0 0 24 24",
    className: "size-3.5",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.55,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (type === "github") {
    return (
      <svg {...p}>
        <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.9a3.4 3.4 0 0 0-1-2.6c3.2-.3 6.5-1.5 6.5-7A5.4 5.4 0 0 0 18 4.8 5 5 0 0 0 17.9 1S16.7.7 14 2.5a9.6 9.6 0 0 0-4 0C7.3.7 6.1 1 6.1 1A5 5 0 0 0 6 4.8 5.4 5.4 0 0 0 4.5 8.9c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-1 2.6V21" />
      </svg>
    );
  }
  if (type === "telegram") {
    return (
      <svg {...p}>
        <path d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z" />
        <path d="m10.1 13.9 5-5" />
      </svg>
    );
  }
  return (
    <svg {...p}>
      <circle cx="9" cy="12" r="3.8" />
      <circle cx="16" cy="9" r="2.8" />
      <circle cx="16.5" cy="16" r="2.3" />
    </svg>
  );
}

function ArrowConnector() {
  return (
    <svg
      viewBox="0 0 48 12"
      className="mx-1 hidden h-3 w-10 shrink-0 text-[var(--color-primary)] sm:block md:w-12 lg:mx-2 lg:w-14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6h40M36 1.5 43.5 6 36 10.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
    </svg>
  );
}

export default function About() {
  const rootRef = useRef(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 28,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray("[data-stagger]").forEach((group) => {
        gsap.from(group.querySelectorAll("[data-item]"), {
          autoAlpha: 0,
          y: 18,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.05,
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      dir="rtl"
      className="relative isolate overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      {/* Dotted grid — full page atmosphere like the reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.55] [background-image:radial-gradient(circle,var(--color-dots-muted)_1px,transparent_1px)] [background-size:26px_26px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,var(--color-glow),transparent_55%)]"
      />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative px-4 pb-16 pt-28 sm:px-6 sm:pt-32 md:px-8 lg:px-10 lg:pb-24 xl:px-12">
        <div
          data-reveal
          className="relative mx-auto grid max-w-[1240px] overflow-hidden border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_65%,transparent)] shadow-[0_0_80px_-28px_var(--color-glow),0_40px_80px_-48px_rgba(0,0,0,0.75)] backdrop-blur-md lg:grid-cols-[1.05fr_0.95fr]"
          style={{
            borderRadius: "28px 18px 36px 18px",
          }}
        >
          {/* Image LEFT (visual) — second in RTL DOM */}
          <figure className="relative min-h-[260px] max-lg:order-first lg:min-h-[480px] xl:min-h-[520px]">
            <img
              src="/images/about-hero-workspace.jpg"
              alt="فضای کار SIRYX"
              className="absolute inset-0 size-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,transparent_40%,color-mix(in_srgb,var(--color-surface)_55%,transparent)_100%),radial-gradient(ellipse_at_25%_80%,color-mix(in_srgb,var(--color-primary)_30%,transparent),transparent_55%)]"
            />
          </figure>

          {/* Copy RIGHT (visual) — first in RTL DOM */}
          <div className="relative flex flex-col justify-center gap-5 px-6 py-8 sm:gap-6 sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-14">
            <div className="inline-flex w-fit items-center gap-2 text-[13px] text-[var(--color-muted)]">
              <span className="size-2 rounded-full bg-[var(--color-primary)] shadow-[0_0_12px_var(--color-primary)]" />
              درباره ما
            </div>

            <h1 className="font-lalezar text-[2.35rem] leading-[1.25] sm:text-5xl lg:text-[3.35rem]">
              <span className="text-[var(--color-primary)]">ما</span> کی هستیم؟
            </h1>

            <div className="max-w-[34rem] space-y-4 text-[13.5px] leading-8 text-[var(--color-muted)] sm:text-[14.5px] sm:leading-9">
              <p>
                ما یه تیم کوچیک ولی پرانرژی‌ایم که عاشق ساختن تجربه‌های دیجیتال متفاوتیم. از ایده تا
                اجرا، کنار هم طراحی و توسعه می‌کنیم تا چیزی بسازیم که هم قشنگ باشه هم کاربردی.
              </p>
              <p>
                تو SIRYX تمرکز ما روی جزئیاته؛ انیمیشن، حس برند، سرعت و تجربه‌ای که مخاطب رو درگیر
                کنه. هر پروژه رو مثل یه اثر شخصی می‌بینیم، نه فقط یه سفارش.
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-medium text-[var(--color-on-primary)] shadow-[0_0_28px_var(--color-glow)] transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98]"
              >
                بیشتر بدون
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SKILLS — cards LEFT, text RIGHT ═══════════ */}
      <section className="relative px-4 py-16 sm:px-6 md:px-8 lg:px-10 lg:py-24 xl:px-12">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14 xl:gap-16">
          {/* Text RIGHT */}
          <div data-reveal className="lg:max-w-[22rem] lg:justify-self-start">
            <h2 className="font-lalezar text-4xl leading-tight sm:text-[2.75rem]">آنچه بلدیم</h2>
            <p className="mt-4 text-[13.5px] leading-8 text-[var(--color-muted)] sm:text-[14.5px] sm:leading-9">
              با ابزارهایی کار می‌کنیم که برامون آشنا و قابل‌اعتمادن؛ از طراحی رابط تا توسعه مدرن وب.
            </p>
          </div>

          {/* Cards LEFT — exact 4×2, LTR order like the reference */}
          <div
            data-stagger
            dir="ltr"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
          >
            {SKILLS.map((skill) => (
              <article
                key={skill.name}
                data-item
                className="flex items-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_55%,transparent)] px-3 py-3 backdrop-blur-md transition-[border-color,background] duration-300 hover:border-[color-mix(in_srgb,var(--color-primary)_40%,var(--color-border))] hover:bg-[color-mix(in_srgb,var(--color-surface)_80%,transparent)] sm:px-3.5 sm:py-3.5"
              >
                <span className="grid size-8 shrink-0 place-items-center text-[var(--color-primary)]">
                  <SkillIcon type={skill.icon} />
                </span>
                <span className="truncate text-[12.5px] text-[var(--color-text)] sm:text-[13px]">
                  {skill.name}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TEAM — title LEFT, cards RIGHT ═══════════ */}
      <section className="relative px-4 py-16 sm:px-6 md:px-8 lg:px-10 lg:py-24 xl:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] top-1/2 size-[28rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-glow),transparent_70%)] blur-2xl"
        />

        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          {/* Cards RIGHT (first in RTL) */}
          <div data-stagger className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {TEAM.map((m) => (
              <article
                key={m.name}
                data-item
                className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-secondary)]"
              >
                {/* Neon top-left corner accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-px -top-px z-20 h-20 w-20"
                  style={{
                    background:
                      "linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 70%, transparent) 0%, transparent 55%)",
                    maskImage: "linear-gradient(135deg, #000 0%, transparent 70%)",
                    WebkitMaskImage: "linear-gradient(135deg, #000 0%, transparent 70%)",
                    boxShadow: "0 0 28px -2px var(--color-glow)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-20 h-[2px] w-24 bg-gradient-to-r from-[var(--color-primary)] to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-20 h-24 w-[2px] bg-gradient-to-b from-[var(--color-primary)] to-transparent"
                />

                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[color-mix(in_srgb,var(--color-bg)_50%,transparent)_45%] to-transparent" />
                </div>

                <div className="relative -mt-36 space-y-2.5 px-5 pb-5 pt-2">
                  <div>
                    <h3 className="font-lalezar text-[1.65rem] leading-none">{m.name}</h3>
                    <p dir="ltr" className="mt-1.5 text-left text-[12px] text-[var(--color-primary)]">
                      {m.role}
                    </p>
                  </div>
                  <p className="text-[12px] leading-6 text-[var(--color-muted)]">{m.bio}</p>
                  <div className="flex items-center gap-2 pt-1">
                    {[
                      { type: "github", href: m.socials.github, label: "GitHub" },
                      { type: "telegram", href: m.socials.telegram, label: "Telegram" },
                      { type: "discord", href: m.socials.discord, label: "Discord" },
                    ].map((s) => (
                      <a
                        key={s.type}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="grid size-8 place-items-center rounded-full border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_70%,transparent)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                      >
                        <SocialIcon type={s.type} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Title LEFT (second in RTL) */}
          <div data-reveal className="lg:max-w-[16rem]">
            <h2 className="font-lalezar text-4xl leading-tight sm:text-[2.75rem]">تیم ما</h2>
            <p className="mt-4 text-[13.5px] leading-8 text-[var(--color-muted)] sm:text-[14.5px] sm:leading-9">
              دو نفر با یه هدف مشترک: ساختن تجربه‌های دیجیتال تمیز، دقیق و به‌یادماندنی.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ WORKFLOW — icons+arrows LEFT, text RIGHT ═══════════ */}
      <section className="relative px-4 py-16 sm:px-6 md:px-8 lg:px-10 lg:py-24 xl:px-12">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          {/* Text RIGHT */}
          <div data-reveal className="lg:max-w-[22rem]">
            <h2 className="font-lalezar text-4xl leading-tight sm:text-[2.75rem]">از ایده تا اجرا</h2>
            <p className="mt-4 text-[13.5px] leading-8 text-[var(--color-muted)] sm:text-[14.5px] sm:leading-9">
              مسیر کارمون ساده‌ست: گوش می‌دیم، طراحی می‌کنیم، می‌سازیم و بعد از تحویل هم کنار شما
              می‌مونیم.
            </p>
          </div>

          {/* Timeline LEFT — line icons + arrows like reference */}
          <div data-stagger dir="ltr">
            <ol className="flex flex-wrap items-start justify-center gap-y-8 sm:flex-nowrap sm:items-center sm:justify-between sm:gap-0">
              {STEPS.map((step, i) => (
                <li key={step.label} data-item className="flex items-center">
                  <div className="flex w-[6.5rem] flex-col items-center gap-3 text-center sm:w-[7rem]">
                    <span className="text-[var(--color-primary)] drop-shadow-[0_0_14px_var(--color-glow)]">
                      <StepIcon type={step.icon} />
                    </span>
                    <span dir="rtl" className="text-[11.5px] leading-5 text-[var(--color-muted)] sm:text-[12px]">
                      {step.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && <ArrowConnector />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section className="relative px-4 pb-20 pt-6 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div
          data-reveal
          className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-8 overflow-hidden border border-[var(--color-border)] px-6 py-12 text-center sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-12 lg:py-12 lg:text-start"
          style={{ borderRadius: "22px" }}
        >
          <img
            src="/images/about-cta-mountains.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-bg)_82%,transparent)_0%,color-mix(in_srgb,var(--color-bg)_45%,transparent)_50%,color-mix(in_srgb,var(--color-bg)_75%,transparent)_100%),radial-gradient(ellipse_at_60%_40%,color-mix(in_srgb,var(--color-primary)_18%,transparent),transparent_60%)]"
          />

          {/* Logo LEFT — in LTR visual; with RTL flex, put button first / logo last for visual LTR order... */}
          {/* Reference LTR visual: logo left | text center | button right */}
          {/* With dir=rtl flex-row: first item = right. So order: button, text, logo */}
          <Link
            href="/contact"
            className="relative z-10 inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-[var(--color-on-primary)] shadow-[0_0_30px_var(--color-glow)] transition-[filter] duration-300 hover:brightness-110 max-lg:order-3"
          >
            بزن بریم
            <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
              <path
                d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <p className="relative z-10 max-w-md font-lalezar text-[1.55rem] leading-relaxed sm:text-[1.85rem] lg:max-w-lg max-lg:order-2">
            برای همکاری یا پروژه جدید با ما در ارتباط باشید
          </p>

          <div className="relative z-10 flex shrink-0 flex-col items-center gap-1.5 lg:items-start max-lg:order-1">
            <span dir="ltr" className="flex items-center gap-2 font-michroma text-xl tracking-[0.16em] sm:text-2xl">
              SIRYX
              <span className="size-2 rounded-full bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]" />
            </span>
            <span dir="ltr" className="text-[11px] tracking-[0.12em] text-[var(--color-muted)]">
              Build Better Together
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

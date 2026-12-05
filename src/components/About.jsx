"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

const ICONS = {
  chat: (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </svg>
  ),
  cube: (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" />
      <path d="M19 17v4M17 19h4" />
    </svg>
  ),
};

const defaultItems = [
  {
    icon: "chat",
    title: "اول گوش می‌دیم",
    text: "قبل از هر خطِ طراحی یا کد، درباره ایده، مخاطب و هدفت حرف می‌زنیم تا مسیر از همون اول روشن باشه و وقت هیچ‌کس تلف نشه.",
    tags: ["مشاوره", "تحلیل", "هدف‌گذاری"],
    image: "/images/Lady2.jpg",
  },
  {
    icon: "cube",
    title: "قدم‌به‌قدم می‌سازیم",
    text: "طراحی و توسعه کنار هم جلو می‌رن. در هر مرحله نتیجه رو می‌بینی، نظر می‌دی و در جریان کار قرار می‌گیری، نه فقط تحویل نهایی.",
    tags: ["طراحی", "توسعه", "بازخورد"],
    image: "/images/Shinoa.jpg",
  },
  {
    icon: "spark",
    title: "روی جزئیات وسواس داریم",
    text: "سرعت، کاربردپذیری، انیمیشن و کیفیت اجرا باید کنار هم درست بشینن. چیزی تحویل می‌دیم که خودمون هم ازش راضی باشیم.",
    tags: ["سرعت", "انیمیشن", "کیفیت"],
    image: "/images/Lady2.jpg",
  },
];

export default function AboutStory({
  title = ["مسیر", "کار"],
  subtitle = "از اولین گفتگو تا آخرین جزئیات، این‌طوری کار می‌کنیم.",
  items = defaultItems,
}) {
  const rootRef = useRef(null);
  const countRef = useRef(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      { isDesktop: "(min-width: 768px)", motion: "(prefers-reduced-motion: no-preference)" },
      (ctx) => {
        const { isDesktop, motion } = ctx.conditions;
        if (!motion) return;

        const root = rootRef.current;
        const wraps = gsap.utils.toArray("[data-wrap]", root);
        const n = wraps.length;

        // هدر
        gsap.fromTo(
          "[data-shead] > *",
          { autoAlpha: 0, y: 36, filter: "blur(12px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
            stagger: 0.12,
            clearProps: "filter",
            scrollTrigger: { trigger: "[data-shead]", start: "top 85%" },
          }
        );

        // هاله‌های متحرک پس‌زمینه
        gsap.utils.toArray("[data-blob]", root).forEach((b, i) => {
          gsap.to(b, {
            x: i % 2 ? -60 : 60,
            y: i % 2 ? 50 : -50,
            duration: 7 + i * 2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });

        wraps.forEach((wrap, i) => {
          const enter = wrap.querySelector("[data-enter]");
          const card = wrap.querySelector("[data-scard]");
          const words = wrap.querySelectorAll("[data-w]");
          const clip = wrap.querySelector("[data-clip]");
          const scale = wrap.querySelector("[data-iscale]");
          const img = wrap.querySelector("[data-img]");
          const cbar = wrap.querySelector("[data-cbar]");
          const seg = root.querySelector(`[data-seg="${i}"]`);

          // ورود کارت
          gsap.fromTo(
            enter,
            { autoAlpha: 0, y: 90, scale: 0.94 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: wrap, start: "top 88%" },
            }
          );

          // رویش عکس با پرده + زوم
          gsap.fromTo(
            clip,
            { clipPath: "inset(0% 0% 100% 0% round 1.25rem)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
              duration: 1.2,
              ease: "power3.inOut",
              scrollTrigger: { trigger: wrap, start: "top 80%" },
            }
          );
          gsap.fromTo(
            scale,
            { scale: 1.35 },
            {
              scale: 1,
              duration: 1.6,
              ease: "power3.out",
              scrollTrigger: { trigger: wrap, start: "top 80%" },
            }
          );

          // پارالاکس عکس
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
            }
          );

          // روشن شدن کلمه‌به‌کلمه‌ی متن
          gsap.set(words, { opacity: 0.22 });
          gsap.to(words, {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: wrap,
              start: "top 62%",
              end: isDesktop ? "top 18%" : "top 25%",
              scrub: true,
            },
          });

          // خط پیشرفت کارت
          gsap.fromTo(
            cbar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top 62%", end: "top 18%", scrub: true },
            }
          );

          // نوار مراحل بالا
          gsap.fromTo(
            seg,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top 60%", end: "bottom 60%", scrub: true },
            }
          );
          ScrollTrigger.create({
            trigger: wrap,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (s) => {
              if (s.isActive && countRef.current) countRef.current.textContent = fa(i + 1);
            },
          });

          // کارتِ قبلی با آمدن کارت بعدی عقب می‌ره (فقط دسکتاپ)
          if (isDesktop && i < n - 1) {
            gsap.to(card, {
              scale: 0.93,
              opacity: 0.45,
              transformOrigin: "50% 0%",
              ease: "none",
              scrollTrigger: {
                trigger: wraps[i + 1],
                start: "top 85%",
                end: "top 22%",
                scrub: true,
              },
            });
          }
        });
      }
    );

    return () => mm.revert();
  }, [items]);

  // نورِ دنبال‌کننده‌ی موس
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={rootRef}
      id="story"
      dir="rtl"
      className="relative overflow-hidden px-4 pb-32 pt-28 text-[var(--color-text)] sm:px-6 lg:px-8"
    >
      <style>{`
        .sstory-card {
          --mx: 50%;
          --my: 50%;
          position: relative;
          border-radius: 2rem;
          background:
            linear-gradient(
              160deg,
              color-mix(in srgb, var(--color-surface) 82%, transparent),
              color-mix(in srgb, var(--color-secondary) 70%, transparent)
            ),
            var(--color-bg);
          box-shadow:
            0 30px 80px -30px rgba(0, 0, 0, 0.8),
            0 0 50px -16px color-mix(in srgb, var(--color-primary) 45%, transparent),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }
        .sstory-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(
            135deg,
            var(--color-primary) 0%,
            color-mix(in srgb, var(--color-primary) 14%, transparent) 35%,
            color-mix(in srgb, var(--color-primary) 8%, transparent) 65%,
            var(--color-primary) 100%
          );
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask-composite: exclude;
          pointer-events: none;
        }
        .sstory-spot {
          background: radial-gradient(
            320px circle at var(--mx) var(--my),
            color-mix(in srgb, var(--color-primary) 15%, transparent),
            transparent 70%
          );
        }
      `}</style>

      {/* پس‌زمینه */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(var(--color-primary)_1px,transparent_1px)] [background-size:32px_32px]"
          style={{
            WebkitMaskImage: "radial-gradient(75% 55% at 50% 30%, #000, transparent)",
            maskImage: "radial-gradient(75% 55% at 50% 30%, #000, transparent)",
          }}
        />
        <div
          data-blob
          className="absolute -right-24 top-24 size-[420px] rounded-full bg-[var(--color-primary)] opacity-[0.13] blur-[110px]"
        />
        <div
          data-blob
          className="absolute -left-32 top-[55%] size-[460px] rounded-full bg-[var(--color-primary)] opacity-[0.09] blur-[130px]"
        />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* هدر */}
        <header data-shead className="mb-16 text-center">
          <p dir="ltr" className="font-mono text-xs tracking-[0.45em] text-[var(--color-primary)]">
            HOW WE WORK
          </p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-6xl font-lalezar!">
            {title[0]} <span className="text-[var(--color-primary)] [text-shadow:0_0_40px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]">{title[1]}</span>
          </h2>
          {subtitle && <p className="mt-5 text-base text-[var(--color-muted)] sm:text-lg">{subtitle}</p>}
        </header>

        <div className="relative">
          {/* نوار مراحلِ چسبان */}
          <div className="sticky top-4 z-40 mx-auto mb-10 flex max-w-sm items-center gap-4 rounded-full border border-[var(--color-primary)]/40 bg-[var(--color-bg)]/70 px-5 py-3 backdrop-blur-md">
            <span dir="ltr" className="font-mono text-xs text-[var(--color-primary)]">
              <span ref={countRef}>{fa(1)}</span>
              <span className="text-[var(--color-muted)]"> / {fa(items.length)}</span>
            </span>
            <div className="flex flex-1 gap-2">
              {items.map((_, i) => (
                <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-primary)_18%,transparent)]">
                  <span
                    data-seg={i}
                    className="block h-full origin-right bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              ))}
            </div>
          </div>

          {/* کارت‌ها: با اسکرول روی هم می‌شینن */}
          {items.map((it, i) => (
            <div
              key={i}
              data-wrap
              className={i < items.length - 1 ? "pb-8 md:pb-[28vh]" : "pb-0"}
            >
              <div className="md:sticky" style={{ top: `calc(6.5rem + ${i} * 1.1rem)` }}>
                <div data-enter>
                  <article
                    data-scard
                    onPointerMove={onMove}
                    className="sstory-card group relative overflow-hidden p-4 sm:p-5 md:min-h-[400px]"
                  >
                    <span
                      aria-hidden="true"
                      className="sstory-spot pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="relative z-10 grid h-full items-stretch gap-6 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
                      {/* متن */}
                      <div className="relative flex flex-col justify-center px-2 py-3 md:px-5 md:py-6">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-4 left-0 select-none text-[8rem] font-black leading-none text-transparent opacity-[0.1] [-webkit-text-stroke:1px_var(--color-primary)]"
                        >
                          {fa(i + 1)}
                        </span>

                        <div className="relative flex items-center gap-4">
                          <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[var(--color-primary)]/70 bg-[color-mix(in_srgb,var(--color-primary)_8%,transparent)] text-[var(--color-primary)] shadow-[0_0_22px_-6px_var(--color-primary)]">
                            {ICONS[it.icon] ?? ICONS.spark}
                          </span>
                          <span dir="ltr" className="font-mono text-[11px] tracking-[0.3em] text-[var(--color-primary)]">
                            STEP {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="relative mt-5 text-3xl leading-tight sm:text-4xl font-lalezar!">
                          {it.title}
                        </h3>

                        <p className="relative mt-4 text-[15px] leading-8 text-[var(--color-muted)] sm:text-base sm:leading-9">
                          {it.text.split(" ").map((w, k) => (
                            <span key={k} data-w className="inline-block">
                              {w}
                              {"\u00A0"}
                            </span>
                          ))}
                        </p>

                        {it.tags?.length > 0 && (
                          <ul className="relative mt-5 flex flex-wrap gap-2">
                            {it.tags.map((t) => (
                              <li
                                key={t}
                                className="rounded-full border border-[var(--color-primary)]/50 bg-[color-mix(in_srgb,var(--color-primary)_6%,transparent)] px-3.5 py-1 text-xs text-[var(--color-primary)] shadow-[0_0_12px_-4px_var(--color-primary)]"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}

                        <span aria-hidden="true" className="relative mt-6 block h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-primary)_14%,transparent)]">
                          <span
                            data-cbar
                            className="block h-full origin-right bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]"
                          />
                        </span>
                      </div>

                      {/* عکس (یکی در میان سمتش عوض می‌شه) */}
                      <div
                        data-clip
                        className={`relative h-64 overflow-hidden rounded-[1.25rem] border border-[var(--color-primary)]/40 max-md:order-first md:h-auto ${
                          i % 2 ? "md:order-first" : ""
                        }`}
                      >
                        <div data-iscale className="absolute inset-0">
                          <img
                            data-img
                            src={it.image}
                            alt={it.title}
                            loading="lazy"
                            className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/75 via-transparent to-transparent" />
                        <span
                          dir="ltr"
                          className="absolute bottom-3 left-3 rounded-full border border-[var(--color-primary)]/60 bg-[var(--color-bg)]/50 px-3 py-1 font-mono text-[10px] tracking-[0.25em] text-[var(--color-primary)] backdrop-blur-md"
                        >
                          {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
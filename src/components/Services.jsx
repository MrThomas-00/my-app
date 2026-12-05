"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const services = [
  {
    number: "01",
    code: "STRATEGY / 01",
    title: "طراحی رابط و تجربه کاربری",
    description: "طراحی تجربه‌هایی روان و قابل‌فهم؛ از وایرفریم و مسیر کاربر تا رابط نهایی.",
    tags: ["UI Design", "UX Research"],
    icon: "design",
  },
  {
    number: "02",
    code: "DEVELOPMENT / 02",
    title: "توسعه وب‌سایت",
    description: "ساخت وب‌سایت‌های سریع، واکنش‌گرا و دقیق؛ با توجه به جزئیات و عملکرد.",
    tags: ["Next.js", "React"],
    icon: "code",
  },
  {
    number: "03",
    code: "APPLICATION / 03",
    title: "توسعه وب‌اپلیکیشن",
    description: "تبدیل ایده‌های پیچیده به ابزارهای تحت وب کاربردی، منظم و قابل‌گسترش.",
    tags: ["Web Apps", "API"],
    icon: "app",
  },
  {
    number: "04",
    code: "IDENTITY / 04",
    title: "هویت بصری و برندینگ",
    description: "ساخت زبان بصری منسجم تا برند شما در هر نقطه، قابل‌شناسایی و ماندگار باشد.",
    tags: ["Visual Identity", "Brand"],
    icon: "brand",
  },
];

function ServiceIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg viewBox="0 0 48 48" className="size-8" {...common} aria-hidden="true">
      {type === "design" && (
        <>
          <rect x="7" y="8" width="34" height="27" rx="4" />
          <path d="M7 16h34M14 12h.01M18 12h.01M24 24l5 5 7-9" />
          <path d="M18 41h12M24 35v6" />
        </>
      )}
      {type === "code" && (
        <>
          <path d="m17 14-10 10 10 10M31 14l10 10-10 10M27 9l-6 30" />
        </>
      )}
      {type === "app" && (
        <>
          <rect x="8" y="7" width="32" height="34" rx="5" />
          <path d="M8 16h32M15 12h.01M20 12h.01M16 23h7v7h-7zM27 23h5M27 28h5M16 34h16" />
        </>
      )}
      {type === "brand" && (
        <>
          <path d="M24 6 29 18 42 19 32 28 35 41 24 34 13 41 16 28 6 19 19 18 24 6Z" />
          <circle cx="24" cy="24" r="5" />
        </>
      )}
    </svg>
  );
}

export default function Services() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const heading = sectionRef.current.querySelectorAll("[data-services-heading]");
      const cards = gsap.utils.toArray("[data-service-card]");

      if (reduceMotion) {
        gsap.set([...heading, ...cards], { autoAlpha: 1, y: 0, x: 0, rotateX: 0 });
        gsap.set("[data-services-line]", { scaleX: 1 });
        return;
      }

      gsap.fromTo(
        heading,
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-services-line]",
        { scaleX: 0, transformOrigin: "right center" },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 64, rotateX: 7 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-services-grid]",
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardEnter = (event) => {
    gsap.to(event.currentTarget, {
      y: -7,
      borderColor: "var(--color-primary)",
      duration: 0.3,
      ease: "power2.out",
    });
    gsap.to(event.currentTarget.querySelector("[data-service-icon]"), {
      y: -3,
      rotate: -7,
      scale: 1.08,
      duration: 0.35,
      ease: "back.out(2)",
    });
    gsap.to(event.currentTarget.querySelector("[data-service-arrow]"), {
      x: -5,
      opacity: 1,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleCardLeave = (event) => {
    gsap.to(event.currentTarget, {
      y: 0,
      borderColor: "var(--color-border)",
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(event.currentTarget.querySelector("[data-service-icon]"), {
      y: 0,
      rotate: 0,
      scale: 1,
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(event.currentTarget.querySelector("[data-service-arrow]"), {
      x: 0,
      opacity: 0.55,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      dir="rtl"
      className="relative isolate overflow-x-clip bg-[var(--color-bg)] px-5 py-28 text-[var(--color-text)] sm:px-8 lg:px-12 lg:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 top-20 size-[420px] rounded-full bg-[var(--color-primary)] opacity-[0.055] blur-[120px]" />
        <div className="absolute -left-48 bottom-0 size-[360px] rounded-full bg-[var(--color-primary)] opacity-[0.04] blur-[110px]" />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle,var(--color-dots-muted)_1px,transparent_1px)] [background-size:30px_30px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] [html[data-theme='light']_&]:opacity-70" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full overflow-hidden sm:w-[82%] lg:w-[72%]"
        style={{
          maskImage: "linear-gradient(to right, black 0%, black 28%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, black 0%, black 28%, transparent 100%)",
        }}
      >
        <video
          className="h-full w-full object-cover object-center opacity-[0.24]  [html[data-theme='light']_&]:opacity-[0.51]"
          src="/videos/Laptop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg)]/10 via-[var(--color-bg)]/35 to-[var(--color-bg)]/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-14 flex flex-col gap-7 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div data-services-heading className="mb-5 flex items-center gap-3 opacity-0">
              <span className="size-2 rounded-full bg-[var(--color-primary)] shadow-[0_0_14px_var(--color-primary)]" />
              <span className="font-michroma text-[10px] tracking-[0.24em] text-[var(--color-primary)]">
                WHAT WE DO / 01—04
              </span>
            </div>

            <h2 data-services-heading className="font-lalezar text-4xl leading-[1.45] opacity-0 sm:text-5xl lg:text-6xl">
              ایده‌ات رو به
              <span className="text-[var(--color-primary)] [text-shadow:0_0_28px_var(--color-glow)]"> تجربه </span>
              تبدیل می‌کنیم.
            </h2>
          </div>

          <p data-services-heading className="max-w-md pb-1 font-vazirmatn text-sm leading-8 text-[var(--color-muted)] opacity-0 md:text-[15px]">
            از اولین طرح تا آخرین خط کد، کنار ایده‌ات هستیم تا چیزی بسازیم که هم زیبا باشد و هم درست کار کند.
          </p>
        </header>

        <div data-services-line className="mb-7 h-px w-full origin-right scale-x-0 bg-gradient-to-l from-[var(--color-primary)]/80 via-[var(--color-border)] to-transparent" />

        <div data-services-grid className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.number}
              data-service-card
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
              className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-secondary)]/65 p-6 opacity-0 [transform-style:preserve-3d] sm:min-h-[330px] sm:p-7"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/[0.075] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10 flex items-start justify-between">
                <div data-service-icon className="flex size-14 items-center justify-center rounded-xl border border-[var(--color-primary)]/25 bg-[var(--color-primary)]/[0.07] text-[var(--color-primary)] shadow-[0_0_28px_var(--color-glow)]">
                  <ServiceIcon type={service.icon} />
                </div>
                <span className="font-michroma text-xs tracking-widest text-[var(--color-muted)]/70">
                  {service.number}
                </span>
              </div>

              <div className="relative z-10 mt-9">
                <span className="font-michroma text-[8px] tracking-[0.16em] text-[var(--color-primary)]/75">
                  {service.code}
                </span>
                <h3 className="mt-3 font-lalezar text-xl leading-[1.7] sm:text-[22px]">
                  {service.title}
                </h3>
                <p className="mt-3 font-vazirmatn text-xs leading-[2.2] text-[var(--color-muted)]">
                  {service.description}
                </p>
              </div>

              <div className="relative z-10 mt-auto flex items-end justify-between gap-3 pt-7">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[var(--color-border)] px-2.5 py-1 font-michroma text-[8px] text-[var(--color-muted)]">
                      {tag}
                    </span>
                  ))}
                </div>
                <span data-service-arrow className="mb-1 text-lg text-[var(--color-primary)] opacity-55">
                  ↙
                </span>
              </div>

              <span className="pointer-events-none absolute -bottom-12 -left-8 size-28 rounded-full border border-[var(--color-primary)]/10 transition-transform duration-700 group-hover:scale-150" />
            </article>
          ))}
        </div>

        <div className="mt-9 flex items-center justify-between gap-4 border-t border-[var(--color-border)]/70 pt-5">
          <span className="font-michroma text-[9px] tracking-[0.2em] text-[var(--color-muted)]/70">
            SIRYX / DIGITAL STUDIO
          </span>
          <span className="font-vazirmatn text-[10px] text-[var(--color-muted)]">
            چهار مسیر، یک هدف؛ تجربه‌ای بهتر.
          </span>
        </div>
      </div>
    </section>
  );
}

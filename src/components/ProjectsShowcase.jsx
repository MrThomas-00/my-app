"use client";

/**
 * ProjectsShowcase
 *
 * استفاده:
 *   import ProjectsShowcase from "@/components/ProjectsShowcase";
 *   <ProjectsShowcase projects={projects} />
 *
 * ساختار هر پروژه (به‌جز id و title بقیه اختیاری‌اند):
 *   {
 *     id, category, title, titleAccent, subtitle, subtitleAccent, description,
 *     image: "/projects/siryx.jpg",            // فایل داخل public (نسبت پیشنهادی ۱۶۰۰×۱۵۲۰)
 *     tech: ["React", { name: "GSAP", icon: "/icons/gsap.svg" }],
 *     link, detailsLink
 *   }
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const defaultProjects = [
  {
    id: "siryx",
    category: "Web Design",
    title: "SIR",
    titleAccent: "YX",
    subtitle: "سایت استودیو دیجیتال",
    subtitleAccent: "سیریکس",
    description: "یک وب‌سایت مدرن و مینیمال برای معرفی استودیو طراحی ما با تمرکز بر تجربه کاربری و انیمیشن‌های روان.",
    image: "",
    tech: ["React", "Next.js", "Tailwind", "GSAP"],
    link: "/projects",
    detailsLink: "/projects",
  },
  {
    id: "shop",
    category: "وب‌سایت",
    title: "فروشگاه",
    subtitle: "فروشگاه آنلاین",
    subtitleAccent: "لوازم خانگی",
    description: "یه فروشگاه آنلاین با سبد خرید، فیلتر محصولات و فرایند پرداخت ساده.",
    image: "",
    tech: ["React", "Tailwind", "Node.js"],
    link: "/projects",
    detailsLink: "/projects",
  },
  {
    id: "tasks",
    category: "اپلیکیشن",
    title: "وظایف",
    subtitle: "اپلیکیشن",
    subtitleAccent: "مدیریت وظایف",
    description: "ابزاری برای اینکه تیم‌های کوچک کارهای روزانه‌شون رو راحت‌تر برنامه‌ریزی و پیگیری کنن.",
    image: "",
    tech: ["React Native", "Firebase"],
    link: "/projects",
    detailsLink: "/projects",
  },
  {
    id: "cafe",
    category: "برندینگ",
    title: "کافه",
    subtitle: "هویت بصری",
    subtitleAccent: "کافه‌رستوران",
    description: "طراحی هویت بصری یک کافه‌رستوران؛ از لوگو و منو تا بسته‌بندی.",
    image: "",
    tech: ["لوگو", "منو", "بسته‌بندی"],
    link: "/projects",
  },
];

/* ---------- استایل‌های مشترک ---------- */

// جعبه‌ی گوشه‌بریده: ::before خط دور و ::after داخل آن. خود عنصر بریده نمی‌شود تا حلقه‌ی فوکوس دیده شود.
const BOX_CLASS = [
  "relative isolate",
  "before:absolute before:inset-0 before:-z-10 before:bg-[var(--color-border)] before:transition-colors before:duration-300",
  "after:absolute after:inset-px after:-z-10 after:bg-[var(--color-secondary)] after:transition-colors after:duration-300",
  "before:[clip-path:polygon(var(--n,10px)_0,calc(100%_-_var(--n,10px))_0,100%_var(--n,10px),100%_calc(100%_-_var(--n,10px)),calc(100%_-_var(--n,10px))_100%,var(--n,10px)_100%,0_calc(100%_-_var(--n,10px)),0_var(--n,10px))]",
  "after:[clip-path:polygon(var(--n,10px)_0,calc(100%_-_var(--n,10px))_0,100%_var(--n,10px),100%_calc(100%_-_var(--n,10px)),calc(100%_-_var(--n,10px))_100%,var(--n,10px)_100%,0_calc(100%_-_var(--n,10px)),0_var(--n,10px))]",
].join(" ");

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";

// قاب تصویر: برش بزرگ بالا-چپ و پایین-راست، برش کوچک دو گوشه‌ی دیگر
const FRAME =
  "[clip-path:polygon(var(--c)_0,calc(100%_-_var(--s))_0,100%_var(--s),100%_calc(100%_-_var(--c)),calc(100%_-_var(--c))_100%,var(--s)_100%,0_calc(100%_-_var(--s)),0_var(--c))]";

const pad = (n) => String(n).padStart(2, "0");
const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Chevron({ back }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[45%] fill-none stroke-current [stroke-width:2]">
      <path d={back ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

function ArrowButton({ back, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={back ? "پروژه‌ی قبلی" : "پروژه‌ی بعدی"}
      className={`${BOX_CLASS} ${FOCUS} flex cursor-pointer items-center justify-center text-[var(--color-primary)] transition-transform duration-300 hover:before:bg-[var(--color-primary)] hover:after:bg-[var(--color-surface)] active:scale-95 ${className}`}
    >
      <Chevron back={back} />
    </button>
  );
}

function TechChip({ item }) {
  const { name, icon } = typeof item === "string" ? { name: item } : item;
  return (
    <li
      dir="ltr"
      className={`${BOX_CLASS} flex min-h-9 items-center gap-2 px-3 text-[12px] text-[var(--color-muted)] transition duration-300 hover:-translate-y-0.5 hover:text-[var(--color-text)] hover:before:bg-[var(--color-primary)] @min-[1024px]:min-h-[calc(55*var(--u))] @min-[1024px]:gap-[calc(12*var(--u))] @min-[1024px]:px-[calc(17*var(--u))] @min-[1024px]:text-[length:max(12px,calc(20*var(--u)))]`}
    >
      <span
        aria-hidden="true"
        className="flex size-5 flex-none items-center justify-center text-[var(--color-primary)] @min-[1024px]:size-[max(16px,calc(30*var(--u)))] [&>svg]:size-full"
      >
        {typeof icon === "string" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon} alt="" className="size-full object-contain" />
        ) : (
          (icon ?? (
            <span className="flex size-full items-center justify-center rounded-full border border-current text-[0.7em] font-bold">
              {name.slice(0, 1)}
            </span>
          ))
        )}
      </span>
      {name}
    </li>
  );
}

/* ---------- محتوای متنی یک پروژه ---------- */

function Details({ project, active }) {
  const { category, title, titleAccent, subtitle, subtitleAccent, description, tech = [], link, detailsLink } = project;
  return (
    // موبایل و تبلت راست‌چین؛ دسکتاپ مثل مرجع هم‌تراز با لبه‌ی چپ ستون
    <div data-panel className={`min-w-0 text-right [grid-area:1/1] @min-[1024px]:text-left ${active ? "" : "invisible"}`}>
      {category && (
        <div data-part className="flex justify-end @min-[1024px]:justify-start">
          <p
            className={`${BOX_CLASS} inline-flex min-h-9 items-center gap-2.5 px-3.5 text-[13px] @min-[1024px]:min-h-[calc(53*var(--u))] @min-[1024px]:gap-[calc(17*var(--u))] @min-[1024px]:px-[calc(18*var(--u))] @min-[1024px]:text-[length:max(13px,calc(21*var(--u)))]`}
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-glow),0_0_18px_var(--color-glow)]"
            />
            <span dir="auto">{category}</span>
          </p>
        </div>
      )}

      <h3
        data-part
        dir="auto"
        className="mt-4 font-vazirmatn! text-[length:clamp(38px,11cqw,62px)] leading-none font-extrabold break-words @min-[1024px]:mt-[calc(22*var(--u))] @min-[1024px]:text-[length:calc(86*var(--u))]"
      >
        {title}
        {titleAccent && <span className="text-[var(--color-primary)]">{titleAccent}</span>}
      </h3>

      {subtitle && (
        <p
          data-part
          dir="rtl"
          lang="fa"
          className={`mt-3 text-[length:clamp(19px,4.8cqw,26px)] leading-normal font-bold @min-[1024px]:mt-[calc(5*var(--u))] @min-[1024px]:text-[length:calc(34*var(--u))]`}
        >
          {subtitle} {subtitleAccent && <span className="text-[var(--color-primary)]">{subtitleAccent}</span>}
        </p>
      )}

      {description && (
        <p
          data-part
          dir="rtl"
          lang="fa"
          className={`mt-4 ml-auto max-w-[34em] text-[14px] leading-7 text-[var(--color-muted)] @min-[1024px]:mt-[calc(36*var(--u))] @min-[1024px]:ml-0 @min-[1024px]:max-w-[calc(565*var(--u))] @min-[1024px]:text-[length:max(14px,calc(25*var(--u)))] @min-[1024px]:leading-[1.68]`}
        >
          {description}
        </p>
      )}

      {tech.length > 0 && (
        <ul
          data-part
          dir="ltr"
          className="mt-6 flex flex-wrap justify-end gap-2.5 @min-[1024px]:justify-start @min-[1024px]:mt-[calc(36*var(--u))] @min-[1024px]:gap-[calc(27*var(--u))]"
        >
          {tech.map((item) => (
            <TechChip key={typeof item === "string" ? item : item.name} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}

function Actions({ project, active }) {
  const { link, detailsLink, title, titleAccent = "" } = project;
  return (
    <div
      data-panel
      className={`flex flex-wrap items-center justify-end gap-x-8 @min-[1024px]:justify-start gap-y-5 [grid-area:1/1] @min-[1024px]:gap-x-[calc(66*var(--u))] ${active ? "" : "invisible"}`}
    >
      {link && (
        <div data-part>
          <Link
            href={link}
            {...external(link)}
            aria-label={`مشاهده پروژه: ${title}${titleAccent}`}
            className={`group/cta ${FOCUS} relative isolate flex min-h-12 items-center justify-center gap-5 px-6 text-[14px] font-bold text-[var(--hero-button-text)] transition-colors duration-300 before:absolute before:inset-0 before:-z-10 before:translate-x-1 before:translate-y-0.5 before:bg-[var(--color-primary)] before:transition before:duration-300 before:[clip-path:polygon(10px_0,100%_0,100%_calc(100%_-_16px),calc(100%_-_16px)_100%,0_100%,0_10px)] after:absolute after:inset-0 after:-z-10 after:bg-[var(--hero-button-tint)] after:transition-colors after:duration-300 after:[clip-path:polygon(10px_0,100%_0,100%_calc(100%_-_16px),calc(100%_-_16px)_100%,0_100%,0_10px)] hover:text-[var(--color-on-primary)] hover:before:translate-x-[7px] hover:before:translate-y-1 hover:after:bg-[var(--color-primary)] @min-[1024px]:min-h-[max(48px,calc(73*var(--u)))] @min-[1024px]:min-w-[calc(275*var(--u))] @min-[1024px]:gap-[calc(32*var(--u))] @min-[1024px]:text-[length:max(14px,calc(22*var(--u)))]`}
          >
            <span dir="rtl">مشاهده پروژه</span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5 flex-none fill-none stroke-current transition-transform duration-300 [stroke-width:1.8] group-hover/cta:translate-x-[3px] group-hover/cta:-translate-y-[3px]"
            >
              <path d="M5 19L19 5M8 5h11v11" />
            </svg>
          </Link>
        </div>
      )}
      {detailsLink && (
        <div data-part>
          <Link
            href={detailsLink}
            {...external(detailsLink)}
            className={`group/more ${FOCUS} flex items-center gap-6 text-[15px] transition-colors duration-300 hover:text-[var(--color-primary)] @min-[1024px]:text-[length:max(14px,calc(21*var(--u)))]`}
          >
            <span
              dir="rtl"
              className="border-b border-[var(--color-border)] pb-1.5 transition-colors group-hover/more:border-[var(--color-primary)]"
            >
              جزئیات بیشتر
            </span>
            <span aria-hidden="true" className="h-px w-9 bg-[var(--color-primary)] transition-all duration-300 group-hover/more:w-12" />
          </Link>
        </div>
      )}
    </div>
  );
}

/* ---------- کامپوننت اصلی ---------- */

export default function ProjectsShowcase({ projects = defaultProjects, id = "projects", label = "پروژه‌های SIRYX" }) {
  const total = projects.length;
  const hasProjects = total > 0;
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0]));
  const index = Math.min(current, Math.max(total - 1, 0)); // اگه آرایه کوتاه‌تر شد
  const rootRef = useRef(null);
  const shownRef = useRef(0);
  const directionRef = useRef(1);
  const swipeRef = useRef(null);

  const go = (next, direction) => {
    const target = (next + total) % total;
    if (target === index) return;
    directionRef.current = direction ?? (target > index ? 1 : -1);
    // اگه فوکوس روی لینک پروژه‌ی فعلیه، قبل از پنهان‌شدنش به سکشن برمی‌گرده
    if (document.activeElement?.closest("[data-panel]")) rootRef.current.focus({ preventScroll: true });
    setSeen((old) => new Set(old).add(index).add(target));
    setCurrent(target);
  };
  const prev = () => go(index - 1, -1);
  const next = () => go(index + 1, 1);

  const onKeyDown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const actions = { ArrowLeft: prev, ArrowRight: next };
    if (!actions[e.key]) return;
    e.preventDefault();
    actions[e.key]();
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") swipeRef.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return;
    if (dx < 0) next();
    else prev();
  };

  // ---------- ورود با اسکرول + تنفس ملایم نور گوشه‌ها ----------
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(root);
        const visual = q("[data-enter-visual]")[0];
        const info = q("[data-enter-info]")[0];

        gsap
          .timeline({ scrollTrigger: { trigger: visual, start: "top 80%", once: true } })
          .from(visual, { autoAlpha: 0, x: -40, duration: 1, ease: "power3.out", clearProps: "all" })
          .from(q("[data-side-arrow]"), { autoAlpha: 0, duration: 0.6, clearProps: "opacity,visibility" }, 0.5);

        gsap.from(q("[data-enter-info] > *"), {
          autoAlpha: 0,
          y: 24,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: { trigger: info, start: "top 85%", once: true },
        });

        gsap.fromTo(
          q("[data-glow]"),
          { opacity: 0.35 },
          {
            opacity: 1,
            duration: 2.8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
          },
        );
      },
      root,
    );

    return () => media.revert();
  }, [hasProjects]);

  // ---------- جابه‌جایی بین پروژه‌ها ----------
  useIsoLayoutEffect(() => {
    const from = shownRef.current;
    if (from === index) return;
    shownRef.current = index;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // کلیک‌های پشت‌سرهم: revert در cleanup همه‌چیز را به حالت تمیز برمی‌گرداند
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(rootRef);
      const slides = q("[data-slide]");
      const d = directionRef.current;

      if (slides[from]) {
        gsap.fromTo(
          slides[from],
          { visibility: "visible", zIndex: 0 },
          { visibility: "visible", xPercent: -6 * d, duration: 0.8, ease: "power3.inOut", clearProps: "all" },
        );
      }
      gsap.fromTo(
        slides[index],
        { clipPath: d > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)", zIndex: 1 },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.inOut", clearProps: "all" },
      );
      gsap.fromTo(slides[index].firstElementChild, { scale: 1.1 }, { scale: 1, duration: 1.1, ease: "power3.out", clearProps: "all" });

      q("[data-panels]").forEach((group, g) => {
        const parts = group.children[index]?.querySelectorAll("[data-part]");
        if (!parts?.length) return;
        gsap.fromTo(
          parts,
          { autoAlpha: 0, x: 22 * d },
          { autoAlpha: 1, x: 0, duration: 0.55, stagger: 0.06, delay: 0.12 + g * 0.22, ease: "power3.out", clearProps: "all" },
        );
      });
      gsap.fromTo(q("[data-count]"), { yPercent: 100 * d }, { yPercent: 0, duration: 0.45, ease: "power3.out", clearProps: "all" });
    }, rootRef);

    return () => ctx.revert();
  }, [index]);

  if (!total) return null;

  const many = total > 1;
  const near = (i) => seen.has(i) || [0, 1, total - 1].includes(Math.abs(i - index));
  const active = projects[index];

  return (
    <section
      ref={rootRef}
      id={id}
      dir="ltr"
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label={label}
      aria-roledescription="carousel"
      className="@container relative isolate overflow-hidden bg-[var(--color-bg)] font-vazirmatn text-[var(--color-text)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-primary)] focus-visible:ring-inset"
    >
      {/* ---------- پس‌زمینه ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [background-image:radial-gradient(34%_48%_at_0%_0%,var(--color-glow),transparent_70%),radial-gradient(40%_52%_at_100%_100%,var(--color-glow),transparent_70%)]" />
        <div className="absolute inset-0 [background-image:radial-gradient(var(--color-dots-muted)_1px,transparent_1.5px)] [background-size:24px_24px] [mask-image:linear-gradient(115deg,black,transparent_28%,transparent_72%,black)]" />
        <svg viewBox="0 0 247 150" className="absolute top-[11%] right-0 w-[15%] min-w-24 fill-none stroke-[var(--color-border)]">
          <path d="M0 150L150 1H247" />
          <path d="M96 55L150 1" className="stroke-[var(--color-primary)] opacity-60" />
        </svg>
        <svg viewBox="0 0 307 331" className="absolute right-0 bottom-0 w-[18%] min-w-28 fill-none stroke-[var(--color-border)]">
          <path d="M0 331L155 175H307M117 153H150L307 0" />
          <path d="M60 271L155 175" className="stroke-[var(--color-primary)] opacity-60" />
        </svg>
        <svg viewBox="0 0 40 40" className="absolute top-0 left-0 size-10 fill-none stroke-[var(--color-primary)] opacity-60">
          <path d="M0 24L24 0" />
        </svg>
      </div>

      {/* اندازه‌های دسکتاپ از مرجع ۱۶۷۲ پیکسلی؛ --u یعنی یک پیکسل مرجع */}
      <div className="mx-auto grid max-w-[580px] grid-cols-1 gap-y-6 px-4 pt-20 pb-10 [grid-template-areas:'visual'_'info'] @min-[1024px]:max-w-[1500px] @min-[1024px]:grid-cols-[calc(74*var(--u))_calc(66*var(--u))_calc(666*var(--u))_calc(62*var(--u))_calc(631*var(--u))_calc(66*var(--u))_calc(74*var(--u))] @min-[1024px]:items-start @min-[1024px]:justify-center @min-[1024px]:gap-y-0 @min-[1024px]:px-0 @min-[1024px]:pt-[calc(120*var(--u))] @min-[1024px]:pb-[calc(76*var(--u))] @min-[1024px]:pr-[calc(40*var(--u))] @min-[1024px]:pl-[calc(41*var(--u))] @min-[1024px]:[--u:calc(min(100cqw,1672px)/1944)] @min-[1024px]:[grid-template-areas:'prev_._visual_._info_._next']">
        {many && (
          <div data-side-arrow className="hidden [grid-area:prev] @min-[1024px]:mt-[calc(263*var(--u))] @min-[1024px]:block">
            <ArrowButton back onClick={prev} className="h-[calc(81*var(--u))] w-[calc(74*var(--u))] [--n:calc(14*var(--u))]" />
          </div>
        )}

        {/* ---------- تصویر ---------- */}
        <div className="min-w-0 [grid-area:visual]">
          <div data-enter-visual>
            <div
              className="relative aspect-[666/634] w-full touch-pan-y [--c:30px] [--s:8px] @min-[1024px]:[--c:calc(42*var(--u))] @min-[1024px]:[--s:calc(8*var(--u))]"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeRef.current = null)}
            >
              <div className={`size-full bg-[var(--color-border)] p-px ${FRAME}`}>
                <div className={`relative size-full overflow-hidden bg-[var(--color-secondary)] ${FRAME}`}>
                  {projects.map((project, i) => (
                    <div key={project.id} data-slide className={`absolute inset-0 overflow-hidden ${i === index ? "" : "invisible"}`}>
                      <div className="relative size-full">
                        {project.image && near(i) ? (
                          <Image
                            src={project.image}
                            alt={`${project.title}${project.titleAccent ?? ""}`}
                            fill
                            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 600px, 92vw"
                            className="object-cover select-none"
                            draggable={false}
                          />
                        ) : (
                          <div className="flex size-full flex-col items-center justify-center gap-3 [background-image:linear-gradient(150deg,var(--color-surface),var(--color-secondary)_70%)]">
                            <span dir="auto" className="text-4xl font-extrabold text-[var(--color-muted)] opacity-50">
                              {project.title}
                              {project.titleAccent}
                            </span>
                            <span dir="rtl" className="text-xs text-[var(--color-muted)]">
                              جای تصویر پروژه
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* گوشه‌های نئونی */}
              {["-top-px -left-px", "-right-px -bottom-px rotate-180"].map((position) => (
                <svg
                  key={position}
                  viewBox="0 0 72 72"
                  aria-hidden="true"
                  className={`pointer-events-none absolute z-10 size-[44px] overflow-visible fill-none @min-[1024px]:size-[calc(72*var(--u))] ${position}`}
                >
                  <g data-glow>
                    <path d="M1.5 70V43L43 1.5H70" className="stroke-[var(--color-glow)] blur-[5px] [stroke-width:14]" />
                    <path d="M1.5 70V43L43 1.5H70" className="stroke-[var(--color-glow)] blur-[2px] [stroke-width:8]" />
                  </g>
                  <path d="M1.5 70V43L43 1.5H70" className="stroke-[var(--color-primary)] [stroke-width:3.5]" />
                </svg>
              ))}

              {/* شماره‌ی پروژه */}
              <div
                aria-hidden="true"
                className={`${BOX_CLASS} absolute! top-4 left-7 z-10 flex h-10 items-center gap-2 overflow-hidden px-4 text-sm font-semibold @min-[1024px]:top-[calc(22*var(--u))] @min-[1024px]:left-[calc(37*var(--u))] @min-[1024px]:h-[calc(51*var(--u))] @min-[1024px]:px-[calc(19*var(--u))] @min-[1024px]:text-[length:max(13px,calc(23*var(--u)))]`}
              >
                <span className="overflow-hidden">
                  <span data-count className="block text-[var(--color-primary)]">
                    {pad(index + 1)}
                  </span>
                </span>
                <span className="text-[var(--color-muted)]">/ {pad(total)}</span>
              </div>

              {many && (
                <div className="absolute bottom-4 left-4 z-10 flex gap-2 @min-[1024px]:bottom-[calc(18*var(--u))] @min-[1024px]:left-[calc(22*var(--u))] @min-[1024px]:gap-[calc(9*var(--u))]">
                  {[true, false].map((back) => (
                    <ArrowButton
                      key={String(back)}
                      back={back}
                      onClick={back ? prev : next}
                      className="size-10 [--n:8px] @min-[1024px]:size-[max(36px,calc(52*var(--u)))]"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ---------- Progress Indicator ---------- */}
          {many && (
            <div className="mt-5 flex items-center @min-[1024px]:mt-[calc(66*var(--u))]">
              {total <= 12 ? (
                <div className="flex w-full gap-1.5 @min-[1024px]:gap-[calc(11*var(--u))]">
                  {projects.map((project, i) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`پروژه‌ی ${i + 1} از ${total}`}
                      aria-current={i === index ? "true" : undefined}
                      className={`group/dot ${FOCUS} max-w-[52px] min-w-0 flex-1 cursor-pointer py-2 @min-[1024px]:max-w-[calc(52*var(--u))]`}
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-colors duration-500 ${
                          i === index
                            ? "bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-glow),0_0_18px_var(--color-glow)]"
                            : "bg-[var(--color-border)] group-hover/dot:bg-[var(--color-muted)]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              ) : (
                // تعداد زیاد: یک نوار پیوسته
                <div
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={total}
                  aria-valuenow={index + 1}
                  className="my-2 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-[var(--color-border)]"
                >
                  <div
                    className="h-full origin-left bg-[var(--color-primary)] transition-transform duration-500"
                    style={{ transform: `scaleX(${(index + 1) / total})` }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* ---------- اطلاعات ---------- */}
        <div data-enter-info className="min-w-0 [grid-area:info] @min-[1024px]:pt-[calc(17*var(--u))]">
          <div data-panels className="grid">
            {projects.map((project, i) => (
              <Details key={project.id} project={project} active={i === index} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="mt-7 h-px w-full bg-[var(--color-border)] @min-[1024px]:mt-[calc(36*var(--u))] @min-[1024px]:w-[calc(458*var(--u))]"
          >
            <div
              className="h-full origin-left bg-[var(--color-primary)] transition-transform duration-700 ease-out"
              style={{ transform: `scaleX(${(index + 1) / total})` }}
            />
          </div>

          <div data-panels className="mt-7 grid @min-[1024px]:mt-[calc(33*var(--u))]">
            {projects.map((project, i) => (
              <Actions key={project.id} project={project} active={i === index} />
            ))}
          </div>
        </div>

        {many && (
          <div data-side-arrow className="hidden [grid-area:next] @min-[1024px]:mt-[calc(265*var(--u))] @min-[1024px]:block">
            <ArrowButton onClick={next} className="h-[calc(81*var(--u))] w-[calc(74*var(--u))] [--n:calc(14*var(--u))]" />
          </div>
        )}
      </div>

      <p aria-live="polite" className="sr-only">
        {`پروژه‌ی ${index + 1} از ${total}: ${active.title}${active.titleAccent ?? ""}`}
      </p>
    </section>
  );
}

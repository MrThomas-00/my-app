
"use client";

   
                   
  
           
                                                                  
                                             
  
                                                       
      
                                                                               
                                                                                             
                                                                  
                        
      
   

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const defaultProjects = [
  {
    id: "WebDesign",
    category: "Web Design",
    title: "Web",
    titleAccent: "Design",
    subtitle: "سایت استودیو دیجیتال",
    subtitleAccent: "وب دیزاین",
    description: "یک وب‌سایت مدرن و مینیمال برای معرفی استودیو طراحی ما با تمرکز بر تجربه کاربری و انیمیشن‌های روان",
    image: "/ProjectImg/Tree.png",
    tech: ["React", "Next.js", "Tailwind", "GSAP"],
    link: "/projects",
    detailsLink: "/projects",
  },
    {
    id: "Voxera",
    category: "وب اپلیکیشن",
    title: "Voxera",
    subtitle: "وبسایت",
    subtitleAccent: "Voxera",
    description: "وبسایتی برای سرور گیم با طراحی بستری برای تعامل کاربران و مدیریت سرور",
    image: "/ProjectImg/Voxera.png",
    tech: ["Vite", "PHP", "Tailwind", "MySQL"],
    link: "/projects",
    detailsLink: "/projects",
  },
  {
    id: "telegram-bot",
    category: "ربات تلگرام",
    title: "Telegram",
    titleAccent: "Bot",
    subtitle: "سیستم هوشمند",
    subtitleAccent: "بات‌های تلگرامی",
    description: "مجموعه‌ای از بات‌های تلگرامی چندمنظوره با قابلیت‌هایی مثل آپلود و مدیریت فایل، جست‌وجوی موسیقی، مدیریت گروه و کانال، ابزارهای کاربردی و امکانات هوش مصنوعی؛ توسعه‌یافته با پایتون.",
    image: "/ProjectImg/TelegramBot1.png",
    tech: ["Python", "Telegram Bot API", "AI", "API"],
    link: "/projects",
    detailsLink: "/projects",
  },
  {
    id: "lightNova.v2",
    category: "UI Design",
    title: "Galaxy",
    titleAccent: "Design",
    subtitle: "طراحی رابط کاربری",
    subtitleAccent: "کاربری",
    description: "سایتی مدرن با تم کهکشانی و انیمیشن‌های جذاب برای نمایش نمونه‌کارها و پروژه‌ها، با تمرکز بر تجربه کاربری و طراحی مینیمال.",
    image: "/ProjectImg/light2.png",
    tech: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
    link: "/projects",
  },

    {
    id: "gamealarm",
    category: "Web Design",
    title: "Game",
    titleAccent: "Alarm",
    subtitle: "برای معرفیه ",
    subtitleAccent: "مجموعه",
    description: "ساتی که برای راه اندازی سرور یا کسب کار جهت معرفی و توسعه کار شماست, یک سایت شیک مینیمال با رنگ بندی خاص.",
    image: "/ProjectImg/GameAlarm.png",
    tech: ["HTML", "Tailwind CSS", "JavaScript", "PHP" , "React"],
    link: "/projects",
  },
      {
    id: "void runner",
    category: "void runner",
    title: "VOID ",
    titleAccent: "RUNNER",
    subtitle: "برای معرفی ",
    subtitleAccent: "گیم و بازی",
    description: "تم نعونی و سایبرپانکی خوراک بازی های دو بعدی با سبک نعونی و سایبری.",
    image: "/ProjectImg/Neonsite.png",
    tech: ["Next.js", "GSAP", "Tailwind", "Framer Motion"],
    link: "/projects",
  },
];



                                                                                              
const GLASS =
  "border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_72%,transparent)] backdrop-blur-md transition duration-300";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";

const pad = (n) => String(n).padStart(2, "0");
const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Chevron({ back }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`size-[42%] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2] transition-transform duration-300 ${
        back ? "group-hover/arrow:-translate-x-0.5" : "group-hover/arrow:translate-x-0.5"
      }`}
    >
      <path d={back ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

function ArrowButton({ back, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={back ? "پروژه‌ی قبلی" : "پروژه‌ی بعدی"}
      className={`group/arrow ${GLASS} ${FOCUS} flex size-11 flex-none cursor-pointer items-center justify-center rounded-full text-[var(--color-text)] shadow-[0_10px_28px_-14px_var(--color-primary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] hover:shadow-[0_0_0_6px_var(--color-glow)] active:scale-90 ${className}`}
    >
      <Chevron back={back} />
    </button>
  );
}

const TECH_LOGOS = {
  "React": "https://cdn.simpleicons.org/react/61DAFB",
  "Next.js": "https://cdn.simpleicons.org/nextdotjs/FFFFFF",
  "Tailwind": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  "Tailwind CSS": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  "GSAP": "https://cdn.simpleicons.org/greensock/88CE02",
  "Node.js": "https://cdn.simpleicons.org/nodedotjs/5FA04E",
  "React Native": "https://cdn.simpleicons.org/react/61DAFB",
  "Firebase": "https://cdn.simpleicons.org/firebase/FFCA28",
  "TypeScript": "https://cdn.simpleicons.org/typescript/3178C6",
  "JavaScript": "https://cdn.simpleicons.org/javascript/F7DF1E",
  "HTML": "https://cdn.simpleicons.org/html5/E34F26",
  "CSS": "https://cdn.simpleicons.org/css3/1572B6",
  "Figma": "https://cdn.simpleicons.org/figma/F24E1E",
  "MongoDB": "https://cdn.simpleicons.org/mongodb/47A248",
  "Express": "https://cdn.simpleicons.org/express/FFFFFF",
  "Python": "https://cdn.simpleicons.org/python/3776AB",
  "Telegram Bot API": "https://cdn.simpleicons.org/telegram/26A5E4",
  "Telegram": "https://cdn.simpleicons.org/telegram/26A5E4",
  "AI": "https://cdn.simpleicons.org/openai/FFFFFF",
  "API": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/openapi/openapi-original.svg",
  "Recharts": "https://cdn.simpleicons.org/recharts/FFFFFF",
  "Vite": "https://cdn.simpleicons.org/vite/646CFF",
  "Git": "https://cdn.simpleicons.org/git/F05032",
  "GitHub": "https://cdn.simpleicons.org/github/FFFFFF",
  "GitLab": "https://cdn.simpleicons.org/gitlab/FC6D26",
  "Redux": "https://cdn.simpleicons.org/redux/764ABC",
  "Zustand": "https://cdn.simpleicons.org/zustand/443E38",
  "Sass": "https://cdn.simpleicons.org/sass/CC6699",
  "Bootstrap": "https://cdn.simpleicons.org/bootstrap/7952B3",
  "shadcn/ui": "https://cdn.simpleicons.org/shadcnui/FFFFFF",
  "Framer Motion": "https://cdn.simpleicons.org/framer/0055FF",
  "Three.js": "https://cdn.simpleicons.org/threedotjs/FFFFFF",
  "WordPress": "https://cdn.simpleicons.org/wordpress/21759B",
  "PHP": "https://cdn.simpleicons.org/php/777BB4",
  "Laravel": "https://cdn.simpleicons.org/laravel/FF2D20",
  "Supabase": "https://cdn.simpleicons.org/supabase/3FCF8E",
  "PostgreSQL": "https://cdn.simpleicons.org/postgresql/4169E1",
  "MySQL": "https://cdn.simpleicons.org/mysql/4479A1",
  "Prisma": "https://cdn.simpleicons.org/prisma/2D3748",
  "Docker": "https://cdn.simpleicons.org/docker/2496ED",
  "GraphQL": "https://cdn.simpleicons.org/graphql/E10098",
  "Vercel": "https://cdn.simpleicons.org/vercel/FFFFFF",
  "Netlify": "https://cdn.simpleicons.org/netlify/00C7B7",
  "Cloudflare": "https://cdn.simpleicons.org/cloudflare/F38020",
  "Illustrator": "https://cdn.simpleicons.org/adobeillustrator/FF9A00",
  "Photoshop": "https://cdn.simpleicons.org/adobephotoshop/31A8FF",
  "After Effects": "https://cdn.simpleicons.org/adobeaftereffects/9999FF",
  "Premiere Pro": "https://cdn.simpleicons.org/adobepremierepro/9999FF",
  "Adobe XD": "https://cdn.simpleicons.org/adobexd/FF61F6",
  "Canva": "https://cdn.simpleicons.org/canva/00C4CC",
};

                                                                                          
const LOGO_WHITE = new Set(["Next.js", "Express", "AI", "Recharts", "GitHub", "shadcn/ui", "Three.js", "Vercel"]);
const LOGO_DARK = new Set(["Zustand", "Prisma"]);

function TechChip({ item }) {
  const { name, icon, mono } = typeof item === "string" ? { name: item } : item;
  const [failed, setFailed] = useState(false);
  const logo = icon || TECH_LOGOS[name];
                                                                     
  const tone =
    mono || (!icon && LOGO_WHITE.has(name))
      ? "[html[data-theme='light']_&]:invert"
      : !icon && LOGO_DARK.has(name)
        ? "[html[data-theme='dark']_&]:invert"
        : "";
  return (
    <li
      dir="ltr"
      className={`${GLASS} flex min-h-9 shrink-0 items-center gap-2 rounded-full py-1 pr-3.5 pl-2 text-[12px] text-[var(--color-muted)] hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:text-[var(--color-text)] @min-[1024px]:min-h-[calc(52*var(--u))] @min-[1024px]:gap-[calc(9*var(--u))] @min-[1024px]:py-0 @min-[1024px]:pr-[calc(16*var(--u))] @min-[1024px]:pl-[calc(8*var(--u))] @min-[1024px]:text-[length:max(12px,calc(19*var(--u)))]`}
    >
      <span
        aria-hidden="true"
        className="flex size-6 flex-none items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-primary)] @min-[1024px]:size-[max(24px,calc(36*var(--u)))] [&>svg]:size-3/5"
      >
        {typeof logo === "string" && !failed ? (
                                                               
          <img
            src={logo}
            alt=""
            loading="lazy"
            onError={() => setFailed(true)}
            className={`size-3/5 object-contain ${tone}`}
          />
        ) : logo && typeof logo !== "string" ? (
          logo
        ) : (
          <span className="text-[0.62em] leading-none font-bold">{name.slice(0, 1)}</span>
        )}
      </span>
      {name}
    </li>
  );
}

                                                

function Details({ project, active }) {
  const { category, title, titleAccent, subtitle, subtitleAccent, description, tech = [], link, detailsLink } = project;
  return (
                                                                       
    <div data-panel className={`min-w-0 text-right [grid-area:1/1] @min-[1024px]:text-left ${active ? "" : "invisible"}`}>
      {category && (
        <div data-part className="flex justify-end @min-[1024px]:justify-start">
          <p
            className={`${GLASS} inline-flex min-h-9 items-center gap-2.5 rounded-full px-4 text-[13px] @min-[1024px]:min-h-[calc(53*var(--u))] @min-[1024px]:gap-[calc(14*var(--u))] @min-[1024px]:px-[calc(24*var(--u))] @min-[1024px]:text-[length:max(13px,calc(21*var(--u)))]`}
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
          className={`mt-4 text-center ml-auto max-w-[34em] text-[14px] leading-7 text-[var(--color-muted)] @min-[1024px]:mt-[calc(36*var(--u))] @min-[1024px]:ml-0 @min-[1024px]:max-w-[calc(565*var(--u))] @min-[1024px]:text-[length:max(14px,calc(25*var(--u)))] @min-[1024px]:leading-[1.68]`}
        >
          {description}
        </p>
      )}

      {tech.length > 0 && (
        <ul
          data-part
          dir="rtl"
          className="mt-6 flex w-full min-w-0 flex-nowrap justify-start gap-2.5 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden @min-[1024px]:mt-[calc(36*var(--u))] @min-[1024px]:flex-wrap @min-[1024px]:justify-end @min-[1024px]:gap-[calc(12*var(--u))] @min-[1024px]:overflow-visible @min-[1024px]:px-0"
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
            className={`group/cta ${FOCUS} relative isolate flex min-h-12 items-center justify-center gap-5 px-6 text-[14px] font-bold text-[var(--color-text)] transition-colors duration-300 before:absolute before:inset-0 before:-z-10 before:translate-x-1 before:translate-y-0.5 before:bg-[var(--color-primary)] before:transition before:duration-300 before:[clip-path:polygon(10px_0,100%_0,100%_calc(100%_-_16px),calc(100%_-_16px)_100%,0_100%,0_10px)] after:absolute after:inset-0 after:-z-10 after:bg-[var(--color-surface)] after:transition-colors after:duration-300 after:[clip-path:polygon(10px_0,100%_0,100%_calc(100%_-_16px),calc(100%_-_16px)_100%,0_100%,0_10px)] hover:text-[var(--color-on-primary)] hover:before:translate-x-[7px] hover:before:translate-y-1 hover:after:bg-[var(--color-primary)] @min-[1024px]:min-h-[max(48px,calc(73*var(--u)))] @min-[1024px]:min-w-[calc(275*var(--u))] @min-[1024px]:gap-[calc(32*var(--u))] @min-[1024px]:text-[length:max(14px,calc(22*var(--u)))]`}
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

                                         

export default function ProjectsShowcase({ projects = defaultProjects, id = "projects", label = "پروژه‌های SIRYX" }) {
  const total = projects.length;
  const hasProjects = total > 0;
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0]));
  const [imageOpen, setImageOpen] = useState(false);
  const index = Math.min(current, Math.max(total - 1, 0));                         
  const rootRef = useRef(null);
  const shownRef = useRef(0);
  const directionRef = useRef(1);
  const swipeRef = useRef(null);

  const go = (next, direction) => {
    const target = (next + total) % total;
    if (target === index) return;
    directionRef.current = direction ?? (target > index ? 1 : -1);
                                                                            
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

                                                 
  useIsoLayoutEffect(() => {
    const from = shownRef.current;
    if (from === index) return;
    shownRef.current = index;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

                                                                               
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(rootRef);
      const slides = q("[data-slide]");
      const d = directionRef.current;

      if (slides[from]) {
        gsap.set(slides[from], { visibility: "visible", zIndex: 0, opacity: 1 });
        gsap.to(slides[from], {
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          onComplete: () => gsap.set(slides[from], { clearProps: "opacity,zIndex,visibility" }),
        });
      }

      gsap.fromTo(
        slides[index],
        { opacity: 0, zIndex: 1 },
        { opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "opacity,zIndex" },
      );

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

  const many = total > 1;
  const near = (i) => seen.has(i) || [0, 1, total - 1].includes(Math.abs(i - index));
  const active = projects[index];

  useEffect(() => {
    if (!imageOpen) return;
    const onEscape = (event) => {
      if (event.key === "Escape") setImageOpen(false);
    };
    document.addEventListener("keydown", onEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.body.style.overflow = "";
    };
  }, [imageOpen]);

  if (!total) return null;

  return (
    <>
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

                                                                           
      <div className="mx-auto grid max-w-[580px] grid-cols-1 gap-y-6 px-4 pt-20 pb-10 [grid-template-areas:'visual'_'info'] @min-[1024px]:max-w-[1500px] @min-[1024px]:grid-cols-[calc(72*var(--u))_calc(24*var(--u))_calc(870*var(--u))_calc(44*var(--u))_calc(560*var(--u))_calc(24*var(--u))_calc(72*var(--u))] @min-[1024px]:items-start @min-[1024px]:justify-center @min-[1024px]:gap-y-0 @min-[1024px]:px-0 @min-[1024px]:pt-[calc(120*var(--u))] @min-[1024px]:pb-[calc(76*var(--u))] @min-[1024px]:pr-[calc(40*var(--u))] @min-[1024px]:pl-[calc(41*var(--u))] @min-[1024px]:[--u:calc(min(100cqw,1672px)/1944)] @min-[1024px]:[grid-template-areas:'prev_._visual_._info_._next']">
        {many && (
          <div data-side-arrow className="hidden [grid-area:prev] @min-[1024px]:mt-[calc(310*var(--u))] @min-[1024px]:block">
            <ArrowButton back onClick={prev} className="@min-[1024px]:size-[calc(72*var(--u))]" />
          </div>
        )}

                                           
        <div className="min-w-0 [grid-area:visual] @min-[1024px]:mt-[calc(64*var(--u))]">
          <div data-enter-visual>
            <div
              className="group/project-image relative aspect-[8/5] w-full touch-pan-y overflow-hidden"
              onClick={() => active.image && setImageOpen(true)}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeRef.current = null)}
            >
                                                              
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div
                  data-glow
                  className="absolute top-[54%] left-1/2 h-[86%] w-[92%] -translate-x-1/2 -translate-y-1/2 [background-image:radial-gradient(closest-side,var(--color-glow),transparent),radial-gradient(closest-side,color-mix(in_srgb,var(--color-primary)_34%,transparent),transparent)] [background-position:center,center] [background-repeat:no-repeat] [background-size:100%_100%,74%_80%]"
                />
              </div>

              {projects.map((project, i) => (
                <div key={project.id} data-slide className={`absolute inset-0 ${i === index ? "" : "invisible"}`}>
                  <div className="relative size-full">
                    {project.image && near(i) ? (
                      <Image
                        src={project.image}
                        alt={`${project.title}${project.titleAccent ?? ""}`}
                        fill
                        sizes="(min-width: 1024px) 50vw, (min-width: 640px) 600px, 92vw"
                        className="scale-[1.16] cursor-zoom-in object-contain select-none transition-transform duration-700 ease-out group-hover/project-image:scale-[1.2] @min-[1024px]:translate-y-[calc(14*var(--u))]"
                        draggable={false}
                      />
                    ) : (
                      <div className="flex size-full flex-col items-center justify-center gap-3">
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

                                   
              <div
                aria-label={`پروژه ${index + 1} از ${total}`}
                className={`${GLASS} absolute top-2 left-2 z-10 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text)] shadow-[0_8px_24px_-14px_var(--color-primary)] @min-[1024px]:top-[calc(6*var(--u))] @min-[1024px]:left-[calc(10*var(--u))] @min-[1024px]:gap-[calc(10*var(--u))] @min-[1024px]:px-[calc(20*var(--u))] @min-[1024px]:py-[calc(9*var(--u))] @min-[1024px]:text-[length:max(12px,calc(19*var(--u)))]`}
              >
                <span className="text-[var(--color-primary)]">PROJECT</span>
                <span className="overflow-hidden">
                  <span data-count className="block tabular-nums">{pad(index + 1)}</span>
                </span>
                <span className="text-[var(--color-muted)] tabular-nums">/ {pad(total)}</span>
              </div>

            </div>
          </div>

                                                                                            
          {many && (
            <div className="mt-4 flex items-center justify-between gap-3 @min-[1024px]:mt-[calc(52*var(--u))] @min-[1024px]:justify-start">
              <ArrowButton back onClick={prev} className="@min-[1024px]:hidden" />
              {total <= 12 ? (
                <div className="flex items-center gap-1 @min-[1024px]:gap-[calc(6*var(--u))]">
                  {projects.map((project, i) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`پروژه‌ی ${i + 1} از ${total}`}
                      aria-current={i === index ? "true" : undefined}
                      className={`group/dot ${FOCUS} cursor-pointer rounded-full px-1 py-3`}
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-500 ease-out ${
                          i === index
                            ? "w-9 bg-[var(--color-primary)] shadow-[0_0_12px_var(--color-glow),0_0_22px_var(--color-glow)] @min-[1024px]:w-[calc(52*var(--u))]"
                            : "w-2 bg-[var(--color-border)] group-hover/dot:bg-[var(--color-muted)]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              ) : (
                                             
                <div
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={total}
                  aria-valuenow={index + 1}
                  className="my-2 h-2 w-full max-w-sm overflow-hidden rounded-full bg-[var(--color-border)]"
                >
                  <div
                    className="h-full origin-left rounded-full bg-[var(--color-primary)] transition-transform duration-500"
                    style={{ transform: `scaleX(${(index + 1) / total})` }}
                  />
                </div>
              )}
              <ArrowButton onClick={next} className="@min-[1024px]:hidden" />
            </div>
          )}
        </div>

                                             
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
          <div data-side-arrow className="hidden [grid-area:next] @min-[1024px]:mt-[calc(310*var(--u))] @min-[1024px]:block">
            <ArrowButton onClick={next} className="@min-[1024px]:size-[calc(72*var(--u))]" />
          </div>
        )}
      </div>

      <p aria-live="polite" className="sr-only">
        {`پروژه‌ی ${index + 1} از ${total}: ${active.title}${active.titleAccent ?? ""}`}
      </p>
    </section>

    {imageOpen && active.image && (
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        onClick={() => setImageOpen(false)}
        role="presentation"
      >
        <button
          type="button"
          aria-label="بستن تصویر"
          onClick={() => setImageOpen(false)}
          className="absolute right-5 top-5 z-10 flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-2xl text-white transition hover:bg-white/20"
        >
          ×
        </button>
        <div className="relative h-[88vh] w-[94vw]" onClick={(event) => event.stopPropagation()}>
          <Image
            src={active.image}
            alt={`${active.title}${active.titleAccent ?? ""}`}
            fill
            sizes="94vw"
            className="cursor-zoom-out object-contain"
            priority
          />
        </div>
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs text-white/75 backdrop-blur-md">
          {pad(index + 1)} / {pad(total)}
        </span>
      </div>
    )}
    </>
  );
}
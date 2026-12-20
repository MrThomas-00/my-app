"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

const AMPLITUDE = 36;

                                                                               
const ZOOM = 1;                                                                                                      
const MOVE = 0.9;                                                     
const HOLD = 0.7;                                            
const DWELL = 5000;                                                                                                                 
                                                                                                                
const CORNERS = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 1],
];
const FADE = 120;

                                                                     
const faNumber = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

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
    image: "/ProjectImg/Light2.png",
    tech: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
    link: "/projects",
  },
];

export default function Portfolio({
  projects = defaultProjects,
  title = "کارهامون",
  title2 = "",
  subtitle = "اینجا تعدادی از پروژه‌هایی که با دقت و علاقه ساختیم.",
  snap = true,                                                                                     
}) {
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const [geo, setGeo] = useState({ w: 0, h: 0, H: 0, jx: 0, extra: 0, nodes: [], d: "" });
  const [previewImage, setPreviewImage] = useState(null);

  useIsoLayoutEffect(() => {
    const list = listRef.current;
    const root = rootRef.current;
    if (!list || !root) return;

    const measure = () => {
      const w = list.offsetWidth;
      const h = list.offsetHeight;
      const lr = list.getBoundingClientRect();
      const rr = root.getBoundingClientRect();
      const extra = Math.max(0, Math.round(rr.bottom - lr.bottom));
      const H = h + extra;
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      const cx = desktop ? w / 2 : w - 14;                                                              
      const jx = Math.round(lr.left - rr.left + cx);

      const nodes = Array.from(list.querySelectorAll("[data-item]")).map(
        (li, i) => ({
          x: desktop ? cx + (i % 2 === 0 ? -AMPLITUDE : AMPLITUDE) : cx,
          y: li.offsetTop + li.offsetHeight / 2,
        })
      );

      const pts = [{ x: cx, y: 0 }, ...nodes, { x: cx, y: H }];
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i - 1];
        const q = pts[i];
        const my = (p.y + q.y) / 2;
        d += ` C ${p.x} ${my}, ${q.x} ${my}, ${q.x} ${q.y}`;
      }

      setGeo((prev) =>
        prev.d === d &&
        prev.w === w &&
        prev.h === h &&
        prev.H === H &&
        prev.jx === jx
          ? prev
          : { w, h, H, jx, extra, nodes, d }
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [projects]);

  useIsoLayoutEffect(() => {
    if (!geo.h) return;

    let ctx = null;
    const initializeScrollAnimations = () => {
      if (ctx || !rootRef.current) return;

      ctx = gsap.context(() => {
      const items = gsap.utils.toArray("[data-item]");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set("[data-mask-rect]", { attr: { y: 0 } });
        gsap.set("[data-content]", { autoAlpha: 1, x: 0, y: 0 });
        gsap.set("[data-ring]", { attr: { r: 9 } });
        gsap.set("[data-core]", { attr: { r: 4.5 } });
        gsap.set("[data-junction]", { scaleX: 1 });
        gsap.set("[data-light]", { opacity: 1 });
        return;
      }

                                                                                                       
      gsap.fromTo(
        "[data-mask-rect]",
        { attr: { y: -(geo.H + FADE) } },
        {
          attr: { y: 0 },
          ease: "none",
          scrollTrigger: {
            trigger: "[data-list]",
            start: "top center",
            end: `bottom+=${geo.extra + FADE} 60%`,
            scrub: true,
          },
        }
      );

                                                                             
                                                                                          
                                                                                                      
                                                                                       
      const root = rootRef.current;
      const junctionEl = root.querySelector("[data-junction]");
      const light = root.querySelector("[data-light]");
      const glintR = root.querySelector("[data-glint-r]");
      const glintL = root.querySelector("[data-glint-l]");
      const sectionW = root.clientWidth;

      const glints = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.4 });
      glints
        .fromTo(glintR, { x: 0 }, { x: sectionW - geo.jx, duration: 2.4, ease: "power2.in" }, 0)
        .fromTo(glintL, { x: 0 }, { x: -geo.jx, duration: 2.4, ease: "power2.in" }, 0)
        .fromTo([glintR, glintL], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0)
        .to([glintR, glintL], { opacity: 0, duration: 0.7, ease: "power1.in" }, 1.7);

      gsap
        .timeline({
          paused: true,
          scrollTrigger: {
            trigger: junctionEl,
            start: "top center",
            toggleActions: "play none none reverse",
            onLeaveBack: () => glints.pause(0),
          },
          onComplete: () => glints.restart(),
          onReverseComplete: () => glints.pause(0),
        })
        .fromTo(
          junctionEl,
          { scaleX: 0, transformOrigin: `${geo.jx}px 50%` },
          { scaleX: 1, duration: 0.9, ease: "power3.out" }
        )
        .fromTo(light, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" });

      items.forEach((item, i) => {
                                                                                   
        ScrollTrigger.create({
          trigger: item,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => item.toggleAttribute("data-active", self.isActive),
        });

        const content = item.querySelector("[data-content]");
        const ring = `[data-ring="${i}"]`;
        const core = `[data-core="${i}"]`;

        gsap.set(content, { autoAlpha: 0, x: i % 2 === 0 ? -40 : 40, y: 32 });
        gsap.set(ring, { attr: { r: 0 } });
        gsap.set(core, { attr: { r: 0 } });

        gsap
          .timeline({
            paused: true,
            scrollTrigger: {
              trigger: item,
                                                                                                                                       
                                                                                                                 
              start: "center 58%",
              toggleActions: "play none none reverse",
            },
          })
          .to(ring, { attr: { r: 9 }, duration: 0.35, ease: "back.out(2)" })
          .to(core, { attr: { r: 4.5 }, duration: 0.3, ease: "back.out(3)" }, "<0.05")
          .to(
            content,
            { autoAlpha: 1, x: 0, y: 0, duration: 0.8, ease: "power3.out" },
            "<0.05"
          );
      });

                                                                                                                          
      if (snap && items.length) {
                                                                                                           
        const points = () => {
          const vh = window.innerHeight;
          const max = ScrollTrigger.maxScroll(window);
          return items.map((li) => {
            const top = li.getBoundingClientRect().top + window.scrollY;
            const y = Math.round(top + li.offsetHeight / 2 - vh / 2);
            return Math.min(Math.max(y, 0), max);
          });
        };

        ScrollTrigger.create({
          trigger: "[data-list]",
          invalidateOnRefresh: true,
          start: () => points()[0] - window.innerHeight * 0.4,
          end: () => points()[items.length - 1] + window.innerHeight * 0.4,
          snap: {
            inertia: false,                                                                        
            delay: 0.12,                                                           
            duration: { min: 0.25, max: 0.7 },
            ease: "power2.inOut",
            snapTo: (progress, self) => {
                                                                                                                                                  
              const tooTall = items.some(
                (li) => li.querySelector("[data-content]").offsetHeight > window.innerHeight * 0.92
              );
              if (tooTall) return progress;

              const pts = points();
              const first = pts[0];
              const last = pts[pts.length - 1];
              const span = self.end - self.start;
              const cur = self.start + progress * span;
              const dir = self.direction || 1;                                                      
              const toProgress = (y) => (y - self.start) / span;

                                                                                                                                       
              if (cur <= first) return dir > 0 ? toProgress(first) : progress;
                                                                                                                                        
              if (cur >= last) return dir < 0 ? toProgress(last) : progress;

                                                                                                                                                          
              let a = 0;
              while (a < pts.length - 2 && pts[a + 1] <= cur) a++;
              const t = (cur - pts[a]) / (pts[a + 1] - pts[a]);
              const target =
                dir > 0
                  ? t > 0.25
                    ? pts[a + 1]
                    : pts[a]
                  : t < 0.75
                  ? pts[a]
                  : pts[a + 1];

              return toProgress(target);
            },
          },
        });
      }
      }, rootRef);

      requestAnimationFrame(() => ScrollTrigger.refresh(true));
    };

    const onLoaderComplete = () => initializeScrollAnimations();

    if (document.documentElement.getAttribute("data-loader") === "done") {
      initializeScrollAnimations();
    } else {
      window.addEventListener("siryx:loader-complete", onLoaderComplete, { once: true });
    }

    return () => {
      window.removeEventListener("siryx:loader-complete", onLoaderComplete);
      ctx?.revert();
      rootRef.current?.querySelectorAll("[data-item]").forEach((li) => li.removeAttribute("data-active"));
    };
  }, [geo, snap]);

                                                                                        
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const shots = Array.from(root.querySelectorAll("[data-shot]"));
    const cameraOf = (shot) => shot.querySelector("[data-camera]");
    let current = null;                                                       
    let hovered = null;
    let dwellTimer;

                                                                                                                                                 
    const shift = (side) => -(ZOOM - 1) * 100 * side;

    const stop = () => {
      if (!current) return;
      const camera = cameraOf(current);
      current = null;
      gsap.killTweensOf(camera);
      gsap.to(camera, { scale: 1, xPercent: 0, yPercent: 0, duration: 0.6, ease: "power2.out" });
    };

    const play = (shot) => {
      if (current === shot) return;
      stop();
      current = shot;
      const camera = cameraOf(shot);
      gsap.killTweensOf(camera);
      gsap.set(camera, { transformOrigin: "0 0" });

      const tl = gsap.timeline({
        defaults: { duration: MOVE, ease: "power2.inOut" },
        onUpdate: () => {
          if (!camera.isConnected) tl.kill();
        },
      });
      CORNERS.forEach(([x, y], i) => {
        tl.to(camera, { scale: ZOOM, xPercent: shift(x), yPercent: shift(y) }, i === 0 ? 0 : `+=${HOLD}`);
      });
      tl.to(camera, { scale: 1, xPercent: 0, yPercent: 0 }, `+=${HOLD}`);
      tl.eventCallback("onComplete", () => {
        if (current === shot) current = null;
      });
    };

                                                                        
    const visibility = (shot) => {
      const r = shot.getBoundingClientRect();
      const seen = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      return Math.max(0, seen) / Math.min(r.height, window.innerHeight);
    };

                                                                                                                                                                    
    const watched = () => {
      const distance = (shot) => {
        const r = shot.getBoundingClientRect();
        return Math.abs(r.top + r.height / 2 - window.innerHeight / 2);
      };
      return shots.filter((shot) => visibility(shot) >= 0.8).sort((a, b) => distance(a) - distance(b))[0];
    };

    const startDwell = () => {
      clearTimeout(dwellTimer);
      dwellTimer = setTimeout(() => {
        const shot = hovered || watched();
        if (shot && !document.hidden) play(shot);
      }, DWELL);
    };

                                                                                         
    const onScroll = () => {
      if (current && current !== hovered && visibility(current) < 0.5) stop();
      startDwell();
    };

    const cleanups = shots.map((shot) => {
      let hoverTimer;
                                                                                                                         
      const enter = (e) => {
        if (e.pointerType !== "mouse") return;
        hovered = shot;
        hoverTimer = setTimeout(() => play(shot), 120);
      };
      const leave = (e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(hoverTimer);
        if (hovered === shot) hovered = null;
        if (current === shot) stop();
      };
      shot.addEventListener("pointerenter", enter);
      shot.addEventListener("pointerleave", leave);
      return () => {
        clearTimeout(hoverTimer);
        shot.removeEventListener("pointerenter", enter);
        shot.removeEventListener("pointerleave", leave);
        gsap.killTweensOf(cameraOf(shot));
        gsap.set(cameraOf(shot), { clearProps: "transform" });
      };
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    startDwell();

    return () => {
      clearTimeout(dwellTimer);
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, [projects]);

  return (
    <>
    <section
      ref={rootRef}
      id="portfolio"
      dir="rtl"
      className="relative isolate overflow-hidden  px-4 py-24 text-[var(--color-text)] sm:px-6 lg:px-8"
    >

                                 
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-35 [background-image:radial-gradient(circle,var(--color-dots-muted,var(--color-border))_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)] [html[data-theme='light']_&]:opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/70 px-4 py-2 text-[10px] font-michroma tracking-[0.2em] text-[var(--color-muted)] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_12px_var(--color-primary)]" />
            SELECTED WORKS
          </div>
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="h-px w-8 rounded-full bg-gradient-to-r from-transparent to-[var(--color-primary)] opacity-70 sm:w-16" />
            <h2 className="shrink-0 text-4xl font-lalezar leading-tight sm:text-6xl">
              {title}{title2 ? <span className="text-[var(--color-primary)]">{title2}</span> : null}
            </h2>
            <span className="h-px w-8 rounded-full bg-gradient-to-l from-transparent to-[var(--color-primary)] opacity-70 sm:w-16" />
          </div>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[var(--color-muted)] sm:text-base">{subtitle}</p>
        </header>

        <div ref={listRef} data-list className="relative mt-14 sm:mt-20">
          {geo.h > 0 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0"
              width={geo.w}
              height={geo.H}
              viewBox={`0 0 ${geo.w} ${geo.H}`}
              fill="none"
            >
              <defs>
                <linearGradient
                  id="pf-fade"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2={geo.H}
                >
                  <stop offset="0" style={{ stopColor: "var(--color-primary)", stopOpacity: 0 }} />
                  <stop offset="0.06" style={{ stopColor: "var(--color-primary)", stopOpacity: 0.6 }} />
                  <stop offset="1" style={{ stopColor: "var(--color-primary)", stopOpacity: 0.6 }} />
                </linearGradient>

                <linearGradient id="pf-reveal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset={geo.H / (geo.H + FADE)} stopColor="#fff" />
                  <stop offset="1" stopColor="#000" />
                </linearGradient>
                <mask
                  id="pf-mask"
                  maskUnits="userSpaceOnUse"
                  x="-60"
                  y="0"
                  width={geo.w + 120}
                  height={geo.H}
                >
                  <rect
                    data-mask-rect
                    x="-60"
                    y={-(geo.H + FADE)}
                    width={geo.w + 120}
                    height={geo.H + FADE}
                    fill="url(#pf-reveal)"
                  />
                </mask>
              </defs>

              <g mask="url(#pf-mask)" strokeLinecap="round" strokeLinejoin="round">
                <path d={geo.d} stroke="url(#pf-fade)" strokeWidth="12" opacity="0.1" />
                <path d={geo.d} stroke="url(#pf-fade)" strokeWidth="5" opacity="0.2" />
                <path d={geo.d} stroke="url(#pf-fade)" strokeWidth="1.5" />
              </g>

              {geo.nodes.map((n, i) => (
                <g key={i}>
                  <circle
                    data-ring={i}
                    cx={n.x}
                    cy={n.y}
                    r="0"
                    strokeWidth="2"
                    style={{ fill: "var(--color-bg)", stroke: "var(--color-border)" }}
                  />
                  <circle
                    data-core={i}
                    cx={n.x}
                    cy={n.y}
                    r="0"
                    style={{ fill: "var(--color-primary)", filter: "drop-shadow(0 0 6px var(--color-primary))" }}
                  />
                </g>
              ))}
            </svg>
          )}

          <ul className="relative z-10">
            {projects.map((project, i) => {
              const { title, titleAccent, description, category, tech = [], tags = tech, image, link } = project;
              const imageOnLeft = i % 2 === 0;
              const number = faNumber.format(i + 1);

              const media = image ? (
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  decoding="async"
                  className="size-full scale-[1.08] object-contain"
                />
              ) : (
                                                                             
                <div className="relative flex size-full items-center justify-center [background-image:linear-gradient(150deg,var(--color-surface),var(--color-secondary)_70%)]">
                  <div className="absolute inset-0 [background-image:radial-gradient(var(--color-border)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(closest-side,black,transparent)]" />
                  <div dir="ltr" className="absolute inset-x-0 top-0 flex gap-1.5 border-b border-[var(--color-border)] px-7 py-3.5">
                    <span className="size-1.5 rounded-full bg-[var(--color-primary)]" />
                    <span className="size-1.5 rounded-full bg-[var(--color-border)]" />
                    <span className="size-1.5 rounded-full bg-[var(--color-border)]" />
                  </div>
                  <span className="relative font-lalezar text-8xl leading-none text-[var(--color-primary)] opacity-40 transition-opacity duration-500 group-hover/media:opacity-80 motion-reduce:transition-none">
                    {title.slice(0, 1)}
                  </span>
                </div>
              );

              const frame = (
                <div className="size-full">
                                                                                 
                  <div data-camera className="size-full">
                    {media}
                  </div>
                </div>
              );

              return (
                <li key={project.id} data-item className="group/item py-10 pr-11 md:py-20 md:pr-0">
                  <article data-content className="grid items-center gap-7 md:grid-cols-2 md:gap-x-28">
                    <div className={`order-2 min-w-0 ${imageOnLeft ? "md:order-1" : "md:order-2"}`}>
                      <div className="flex items-center gap-3">
                        <span className="font-lalezar text-3xl leading-none text-[var(--color-primary)]">{number}</span>
                        <span aria-hidden="true" className="h-px w-8 bg-[var(--color-border)] transition-all duration-500 group-data-active/item:w-14 group-data-active/item:bg-[var(--color-primary)]" />
                        <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-secondary)] px-3 py-1 font-vazirmatn text-xs text-[var(--color-muted)]">
                          {category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-3xl leading-snug font-lalezar! md:text-4xl">
                        {title}
                        {titleAccent && (
                          <span className="mr-2 text-[var(--color-primary)]">
                            {titleAccent}
                          </span>
                        )}
                      </h3>
                      <p className="mt-3 max-w-md font-vazirmatn leading-8 text-[var(--color-muted)]">{description}</p>

                      {tags.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {tags.map((tag) => (
                            <li
                              key={tag}
                              dir="auto"
                              className="rounded-md border border-[var(--color-border)] px-2.5 py-1 font-vazirmatn text-xs text-[var(--color-muted)]"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}

                      {link && (
                        <Link
                          href={link}
                          aria-label={`دیدن پروژه: ${title}`}
                          className="group mt-7 inline-flex items-center gap-3 rounded-full border border-[var(--color-primary)] py-2 pr-6 pl-2 text-sm text-[var(--color-text)] shadow-[0_0_24px_var(--color-glow),inset_0_0_18px_var(--color-glow)] transition-colors duration-300 hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
                        >
                          <span className="font-vazirmatn">دیدن پروژه</span>
                          <span className="flex size-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] transition duration-300 group-hover:-translate-x-1 group-hover:bg-[var(--color-on-primary)] group-hover:text-[var(--color-primary)]">
                            <svg
                              viewBox="0 0 24 24"
                              className="size-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M17 17 7 7M16 7H7v9" />
                            </svg>
                          </span>
                        </Link>
                      )}
                    </div>

                    <div
                      data-shot
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse" && image) setPreviewImage({ src: image, title });
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === "mouse") setPreviewImage(null);
                      }}
                      className={`group/media relative order-1 aspect-[4/3] min-w-0 ${imageOnLeft ? "md:order-2" : "md:order-1"}`}
                    >
                      {link ? (
                                                                                                                              
                        <Link href={link} tabIndex={-1} aria-hidden="true" className="block size-full">
                          {frame}
                        </Link>
                      ) : (
                        frame
                      )}


                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

                                                                                                                                                             
      <div
        aria-hidden="true"
        data-junction
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-0"
        style={{ transform: "scaleX(0)", transformOrigin: `${geo.jx}px 50%` }}
      >
                                                                                                                
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[linear-gradient(90deg,transparent,var(--color-primary)_8%,var(--color-primary)_92%,transparent)] opacity-70" />

                                                   
        <div data-light className="absolute inset-0 opacity-0">
                                                                                   
          <div className="absolute inset-x-0 bottom-0 h-10 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-primary)_28%,transparent),transparent)] [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" />

                                                        
          <div className="absolute inset-x-0 bottom-0 h-[2px] [box-shadow:0_-6px_20px_0_color-mix(in_srgb,var(--color-primary)_55%,transparent)]" />

                                                        
          <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-text)_20%,var(--color-text)_80%,transparent)] opacity-70" />

                                                                                                 
          <div
            data-glint-r
            className="absolute bottom-0 h-[3px] w-40 rounded-full bg-[linear-gradient(90deg,transparent,var(--color-primary)_60%,var(--color-text))] opacity-0 [box-shadow:0_-4px_14px_0_color-mix(in_srgb,var(--color-primary)_60%,transparent)]"
            style={{ left: geo.jx }}
          />
          <div
            data-glint-l
            className="absolute bottom-0 h-[3px] w-40 rounded-full bg-[linear-gradient(270deg,transparent,var(--color-primary)_60%,var(--color-text))] opacity-0 [box-shadow:0_-4px_14px_0_color-mix(in_srgb,var(--color-primary)_60%,transparent)]"
            style={{ left: geo.jx - 160 }}
          />
        </div>
      </div>
    </section>

    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center p-6 transition-[opacity,backdrop-filter,background-color,visibility] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${previewImage ? "visible bg-black/55 opacity-100 backdrop-blur-xl" : "invisible bg-black/0 opacity-0 backdrop-blur-0"}`}
    >
      {previewImage?.src ? (
        <img
          src={previewImage.src}
          alt={previewImage.title || ""}
          className="max-h-[88vh] max-w-[92vw] scale-100 object-contain opacity-100 drop-shadow-[0_20px_70px_rgba(0,0,0,0.55)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      ) : null}
    </div>
    </>
  );
}

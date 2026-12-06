"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

const AMPLITUDE = 36;

// ───── دوربین روی عکس پروژه‌ها ─────
const ZOOM = 2; // مقدار زوم
const MOVE = 0.9; // زمان حرکت تا هر گوشه (ثانیه)
const HOLD = 0.7; // مکث روی هر گوشه (ثانیه)
const DWELL = 5000; // بدون موس: بعد از این‌قدر ماندن روی عکس اجرا شود (میلی‌ثانیه)
// ترتیب گوشه‌ها: بالا چپ، بالا راست، پایین چپ، پایین راست  [x, y]
const CORNERS = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 1],
];
const FADE = 120;

// گوشه‌های بریده‌ی قاب تصویر (هماهنگ با سکشن About)
const CUT =
  "[clip-path:polygon(24px_0,100%_0,100%_calc(100%_-_24px),calc(100%_-_24px)_100%,0_100%,0_24px)]";

// شماره‌ی پروژه با رقم فارسی: ۰۱، ۰۲ ...
const faNumber = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const defaultProjects = [
  {
    id: 1,
    title: "فروشگاه آنلاین لوازم خانگی",
    description:
      "یه فروشگاه آنلاین با سبد خرید، فیلتر محصولات و فرایند پرداخت ساده.",
    category: "وب‌سایت",
    tags: ["React", "Tailwind", "Node.js"],
    image: "/ProjectImg/jiffymockup-browser-phone-3200x2000-2026-12-06-11-27-02.png",
    link: "/projects",
  },
  {
    id: 2,
    title: "اپلیکیشن مدیریت وظایف",
    description: "ابزاری برای اینکه تیم‌های کوچک کارهای روزانه‌شون رو راحت‌تر برنامه‌ریزی و پیگیری کنن.",
    category: "اپلیکیشن",
    tags: ["React Native", "Firebase"],
    image: "/ProjectImg/jiffymockup-browser-phone-3200x2000-2026-12-06-11-29-31.png",
    link: "/projects",
  },
  {
    id: 3,
    title: "هویت بصری کافه‌رستوران",
    description: "طراحی هویت بصری یک کافه‌رستوران؛ از لوگو و منو تا بسته‌بندی.",
    category: "برندینگ",
    tags: ["لوگو", "منو", "بسته‌بندی"],
    image: "/ProjectImg/jiffymockup-browser-phone-3200x2000-2026-12-06-11-32-50.png",
    link: "",
  },
  {
    id: 4,
    title: "داشبورد تحلیل فروش",
    description: "نمایش آمار فروش با نمودارهای روشن و گزارش‌هایی که راحت می‌شه خروجی گرفت.",
    category: "وب‌سایت",
    tags: ["React", "Recharts"],
    image: "/ProjectImg/jiffymockup-browser-phone-3200x2000-2026-12-06-11-37-34.png",
    link: "/projects",
  },
  {
    id: 5,
    title: "داشبورد تحلیل فروش",
    description: "نمایش آمار فروش با نمودارهای روشن و گزارش‌هایی که راحت می‌شه خروجی گرفت.",
    category: "وب‌سایت",
    tags: ["React", "Recharts"],
    image: "/ProjectImg/jiffymockup-browser-phone-3200x2000-2026-12-06-11-39-18.png",
    link: "/projects",
  },
];

export default function Portfolio({
  projects = defaultProjects,
  title = "کار",
  title2 = "هامون",
  subtitle = "چندتا از پروژه‌هایی که با دقت و علاقه ساختیم.",
  snap = true, // اسنپ اسکرول: هر پروژه دقیق وسط صفحه می‌نشیند
}) {
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const [geo, setGeo] = useState({ w: 0, h: 0, H: 0, jx: 0, extra: 0, nodes: [], d: "" });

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
      const cx = desktop ? w / 2 : w - 14; // موبایل: خط سمت راست (شروع خواندن)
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

    const ctx = gsap.context(() => {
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

      // خط عمودی: با اسکرول تا لبه‌ی سکشن بعدی کشیده می‌شود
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

      // خط افقی پایین سکشن: یک تایم‌لاین واحد
      //   ۱) خط از نقطه‌ی اتصال به چپ و راست پر می‌شود
      //   ۲) بعد از کامل شدن خط، نور (به سمت بالا) روشن می‌شود
      //   ۳) بعد جرقه‌های نور شروع به دویدن می‌کنند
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
        // پروژه‌ای که وسط صفحه است برجسته می‌شود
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
              // کمی قبل از وسط صفحه فعال می‌شود تا وقتی اسنپ دقیق وسط می‌نشاندش،
              // انیمیشن حتماً پخش شده باشد (نه یک پیکسل مونده به شروع)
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

      // ───── اسنپ اسکرول: هر پروژه دقیق وسط صفحه می‌نشیند ─────
      if (snap && items.length) {
        // موقعیت اسکرولی که در آن مرکز هر پروژه وسط ویوپورت است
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
            inertia: false, // سرعت اسکرول در انتخاب نقطه دخالت نکند
            delay: 0.12, // چند لحظه بعد از ایستادن اسکرول
            duration: { min: 0.25, max: 0.7 },
            ease: "power2.inOut",
            snapTo: (progress, self) => {
              // اگه پروژه‌ای در صفحه جا نمی‌شه، اسنپ نکن تا هیچ بخشی غیرقابل‌دیدن نشه
              const tooTall = items.some(
                (li) => li.querySelector("[data-content]").offsetHeight > window.innerHeight * 0.92
              );
              if (tooTall) return progress;

              const pts = points();
              const first = pts[0];
              const last = pts[pts.length - 1];
              const span = self.end - self.start;
              const cur = self.start + progress * span;
              const dir = self.direction || 1; // 1 = رو به پایین، -1 = رو به بالا
              const toProgress = (y) => (y - self.start) / span;

              // بالای اولین پروژه: از بالا که میاد بنشین، به سمت بالا که میره آزاد
              if (cur <= first) return dir > 0 ? toProgress(first) : progress;
              // پایین آخرین پروژه: از پایین که برمی‌گرده بنشین، به سمت پایین آزاد
              if (cur >= last) return dir < 0 ? toProgress(last) : progress;

              // بین دو پروژه: اگه بیشتر از ۲۵٪ فاصله رو در جهت اسکرول رفته، برو پروژه‌ی بعدی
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

    return () => {
      ctx.revert();
      rootRef.current?.querySelectorAll("[data-item]").forEach((li) => li.removeAttribute("data-active"));
    };
  }, [geo, snap]);

  // ───── زوم دوربین روی گوشه‌های عکس ─────
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const shots = Array.from(root.querySelectorAll("[data-shot]"));
    const cameraOf = (shot) => shot.querySelector("[data-camera]");
    let current = null; // عکسی که الان دوربین رویش است
    let hovered = null;
    let dwellTimer;

    // با مبدأ بالا-چپ، این جابه‌جایی دقیقاً گوشه‌ی موردنظر را در قاب نگه می‌دارد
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

    // چه مقدار از عکس داخل صفحه است (۰ تا ۱)
    const visibility = (shot) => {
      const r = shot.getBoundingClientRect();
      const seen = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      return Math.max(0, seen) / Math.min(r.height, window.innerHeight);
    };

    // عکسی که کاربر رویش ایستاده: تقریباً کامل دیده می‌شود و از همه به وسط صفحه نزدیک‌تر است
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

    // با هر اسکرول شمارش ۵ ثانیه از اول شروع می‌شود
    const onScroll = () => {
      if (current && current !== hovered && visibility(current) < 0.5) stop();
      startDwell();
    };

    const cleanups = shots.map((shot) => {
      let hoverTimer;
      // مکث خیلی کوتاه تا عبور سریع موس هنگام اسکرول چیزی را اجرا نکند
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
    <section
      ref={rootRef}
      id="portfolio"
      dir="rtl"
      className="relative isolate overflow-hidden  px-4 py-24 text-[var(--color-text)] sm:px-6 lg:px-8"
    >

      {/* Dot Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-90 [background-image:radial-gradient(circle,var(--color-dots-muted,var(--color-border))_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)] [html[data-theme='light']_&]:opacity-70"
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
              const { title, description, category, tags = [], image, link } = project;
              const imageOnLeft = i % 2 === 0;
              const number = faNumber.format(i + 1);

              const media = image ? (
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              ) : (
                // جای خالی تا وقتی تصویر اضافه شود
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
                <div className={`size-full bg-[var(--color-border)] p-px transition-colors duration-500 group-hover/media:bg-[var(--color-primary)] group-data-active/item:bg-[color-mix(in_srgb,var(--color-primary)_55%,var(--color-border))] ${CUT}`}>
                  <div className={`size-full overflow-hidden bg-[var(--color-secondary)] ${CUT}`}>
                    {/* GSAP فقط همین لایه را زوم می‌کند */}
                    <div data-camera className="size-full">
                      {media}
                    </div>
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

                      <h3 className="mt-5 text-3xl leading-snug font-lalezar! md:text-4xl">{title}</h3>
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

                    <div data-shot className={`group/media relative order-1 aspect-[4/3] min-w-0 ${imageOnLeft ? "md:order-2" : "md:order-1"}`}>
                      {link ? (
                        // لینک تکراری است، پس از ترتیب Tab و صفحه‌خوان حذف می‌شود
                        <Link href={link} tabIndex={-1} aria-hidden="true" className="block size-full">
                          {frame}
                        </Link>
                      ) : (
                        frame
                      )}

                      {/* گوشه‌های رنگی قاب */}
                      {["-top-px -left-px", "-right-px -bottom-px rotate-180"].map((position) => (
                        <svg
                          key={position}
                          aria-hidden="true"
                          viewBox="0 0 54 56"
                          fill="none"
                          strokeWidth="3"
                          className={`pointer-events-none absolute h-14 w-[54px] overflow-visible stroke-[var(--color-primary)] opacity-50 transition-opacity duration-500 [filter:drop-shadow(0_0_5px_var(--color-primary))] group-hover/media:opacity-100 group-data-active/item:opacity-100 ${position}`}
                        >
                          <path d="M1.5 55V24L24 1.5H53" />
                        </svg>
                      ))}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* خط اتصال به سکشن بعدی: خط عمودی به اینجا می‌چسبد و از وسط به چپ و راست پر می‌شود */}
      <div
        aria-hidden="true"
        data-junction
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-0"
        style={{ transform: "scaleX(0)", transformOrigin: `${geo.jx}px 50%` }}
      >
        {/* خط اصلی (بدون نور؛ نور بعد از کامل شدن خط روشن می‌شود) */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[linear-gradient(90deg,transparent,var(--color-primary)_8%,var(--color-primary)_92%,transparent)] opacity-70" />

        {/* نور: فقط به سمت بالا */}
        <div data-light className="absolute inset-0 opacity-0">
          {/* هاله‌ی نوری که از خط به بالا می‌رود */}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-primary)_28%,transparent),transparent)] [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" />

          {/* درخشش خط (به سمت بالا) */}
          <div className="absolute inset-x-0 bottom-0 h-[2px] [box-shadow:0_-6px_20px_0_color-mix(in_srgb,var(--color-primary)_55%,transparent)]" />

          {/* برق سفید باریک وسط خط */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-text)_20%,var(--color-text)_80%,transparent)] opacity-70" />

          {/* جرقه‌های نور که روی خط به چپ و راست می‌دوند */}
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
  );
}
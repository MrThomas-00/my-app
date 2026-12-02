"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ───── رنگ‌ها (مستقل از تم سایت) ─────
const BG = "#04020a";
const VIOLET = "#7C5CFF";
const LAV = "#B9A6FF";
const LAV_SOFT = "#E6DEFF";

// پرتو اصلی از لبه‌ی چپ تا نزدیک افق (مختصات روی بوم ۱۶۷۲×۹۴۱)
const BEAM = "M-40 262C190 282 390 392 640 524";

// منحنی‌های کم‌رنگ هوا: [مسیر، شفافیت]
const CURVES = [
  ["M150 -10C190 90 250 190 270 330", 0.18],
  ["M470 40C510 110 560 170 590 230", 0.09],
  ["M1700 205C1560 250 1400 350 1290 470", 0.18],
  ["M1700 340C1600 360 1500 400 1440 450", 0.1],
  ["M1380 -10C1330 120 1280 220 1230 300", 0.07],
];



const S_A =
  "M345 0L900 0 740 152C722 168 706 170 688 170L385 170C348 170 322 180 305 196L145 322C100 305 68 262 70 215C72 160 150 70 235 28C275 8 310 0 345 0Z"; // نوار بالا
const S_B = "M305 196L705 325 640 460 145 322Z"; // نوار تیره‌ی وسط
const S_C =
  "M705 325C775 350 822 390 820 440C818 490 795 525 770 545C745 590 685 645 595 675L0 675 165 522C180 508 195 503 215 502L555 502C600 502 622 488 640 460Z"; // قوس راست + نوار پایین
const S_D =
  "M640 460L770 520C774 534 768 546 758 553C720 575 650 540 600 512C620 500 632 482 640 460Z"; // سایه‌ی تیره‌ی چین
const S_ALL = `${S_A} ${S_B} ${S_C}`;

// ستاره‌های ریز آسمان (ثابت، تا سرور و کلاینت یکی باشن)
const STARS = Array.from({ length: 38 }, (_, i) => {
  const a = Math.sin((i + 1) * 127.1) * 43758.5453;
  const b = Math.sin((i + 1) * 311.7) * 12543.31;
  return [
    Math.round((a - Math.floor(a)) * 1672),
    Math.round((b - Math.floor(b)) * 600),
    +(0.5 + ((i * 37) % 10) / 12).toFixed(2),
    +(0.25 + ((i * 53) % 10) / 16).toFixed(2),
  ];
});

const layer = "pointer-events-none absolute inset-0 h-full w-full";

export default function Loader({
  name = "SIRYX",
  minDuration = 2400,
  oncePerSession = false,
}) {
  const rootRef = useRef(null);
  const [done, setDone] = useState(false);

  useIsoLayoutEffect(() => {
    if (oncePerSession && sessionStorage.getItem("siryx-loaded")) {
      window.__siryxLoaded = true;
      setDone(true);
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    // قفل اسکرول (iOS هم)
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      html: html.style.overflow,
      body: body.style.overflow,
      over: html.style.overscrollBehavior,
    };
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    const unlock = () => {
      html.style.overflow = prev.html;
      body.style.overflow = prev.body;
      html.style.overscrollBehavior = prev.over;
    };

    const q = (s) => root.querySelector(s);
    const qa = (s) => Array.from(root.querySelectorAll(s));

    const scene = q("[data-scene]");
    const band = q("[data-band]");
    const haze = q("[data-haze]");
    const water = q("[data-water]");
    const reflect = q("[data-reflect]");
    const mists = qa("[data-mist]");
    const cone = q("[data-cone]");
    const beamPaths = qa("[data-beam]");
    const curvePaths = qa("[data-curve]");
    const sWrap = q("[data-sw]");
    const sGlow = q("[data-sglow]");
    const shine = q("[data-shine]");
    const letters = qa("[data-letter]");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let killed = false;
    let minTimer = 0;
    let introTl = null;
    let exitTl = null;
    const idle = [];
    let resolveIntro = () => {};
    const introDone = new Promise((res) => (resolveIntro = res));

    const finish = () => {
      unlock();
      if (oncePerSession) sessionStorage.setItem("siryx-loaded", "1");
      window.__siryxLoaded = true;
      setDone(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      window.dispatchEvent(new Event("siryx:loaded"));
    };

    // ───── حرکت‌های آرام بعد از ورود ─────
    const startIdle = () => {
      if (killed) return;
      idle.push(
        gsap.to(sGlow, { opacity: 0.6, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 }),
        gsap.to(reflect, { opacity: 0.7, scaleX: 1.12, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 }),
        ...mists.map((m, i) =>
          gsap.to(m, { x: i ? -50 : 50, duration: 8 + i * 2, ease: "sine.inOut", yoyo: true, repeat: -1 })
        )
      );
    };

    // ───── ورود ─────
    const intro = () => {
      introTl = gsap.timeline({
        onComplete: () => {
          startIdle();
          resolveIntro();
        },
      });

      introTl
        .to(haze, { opacity: 1, duration: 1.6, ease: "power2.out" }, 0)
        .to(water, { opacity: 1, duration: 1.8, ease: "power2.out" }, 0.2)
        .to(mists, { opacity: 1, duration: 2.2, ease: "power1.out", stagger: 0.2 }, 0.6)
        // پرتو از چپ می‌آد
        
        .fromTo(cone, { xPercent: -12, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.8, ease: "power2.out" }, 0.3)
        .to(beamPaths, { strokeDashoffset: 0, duration: 1.7, ease: "power2.inOut", stagger: 0.05 }, 0.3)
        .to(curvePaths, { strokeDashoffset: 0, duration: 2, ease: "power2.out", stagger: 0.12 }, 0.6)
        // نشان S: وقتی پرتو بهش می‌رسه روشن می‌شه و نور روش می‌لغزه
        .fromTo(
          sWrap,
          { opacity: 0, scale: 0.94, filter: "blur(14px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out", clearProps: "filter" },
          1.0
        )
        .to(sGlow, { opacity: 1, duration: 1.4, ease: "power2.out" }, 1.1)
        .fromTo(shine, { attr: { x: -350 } }, { attr: { x: 1150 }, duration: 1.4, ease: "power2.inOut" }, 1.5)        // اسم: حرف‌به‌حرف
        .fromTo(
          letters,
          { opacity: 0, y: 10, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "power3.out", stagger: 0.1, clearProps: "filter" },
          1.6
        );
    };

    // ───── خروج: نور به سمت راست پخش می‌شه و سایت نمایان می‌شه ─────
    const exit = () => {
      if (killed) return;
      idle.forEach((t) => t.kill());

      const vw = root.clientWidth || window.innerWidth;
      const bw = Math.max(vw * 0.42, 280);
      const core = bw * 0.8; // جایی از نوار که لبه‌ی روشن اونجاست
      const edge = { x: 0 };

      gsap.set(band, { width: bw });
      const place = () => {
        scene.style.clipPath = `inset(0px 0px 0px ${Math.min(edge.x, vw + 1)}px)`;
        band.style.transform = `translate3d(${edge.x - core}px,0,0)`;
      };
      place();

      exitTl = gsap
        .timeline({ onComplete: finish })
        .to(sGlow, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0)
        .to(band, { opacity: 1, duration: 0.3 }, 0)
        .add(() => window.dispatchEvent(new Event("siryx:reveal")), 0.3)
        .to(edge, { x: vw + core, duration: 1.7, ease: "power2.inOut", onUpdate: place }, 0.3);
    };

    // کاهش حرکت: صحنه‌ی نهایی ثابت، بعد محو
    const showFinal = () => {
      gsap.set([haze, water, mists, cone, sWrap, sGlow, letters], { opacity: 1 });
      gsap.set([...beamPaths, ...curvePaths], { strokeDashoffset: 0 });
    };

    const run = async () => {
      await new Promise((res) => requestAnimationFrame(res));
      if (document.fonts?.ready) await document.fonts.ready;
      if (killed) return;

      if (reduce) showFinal();
      else intro();

      const loaded = new Promise((res) => {
        if (document.readyState === "complete") res();
        else window.addEventListener("load", res, { once: true });
      });
      const minTime = new Promise((res) => {
        minTimer = window.setTimeout(res, reduce ? 500 : minDuration);
      });

      // هم صفحه لود شده باشه، هم حداقل زمان، هم انیمیشن ورود کامل شده باشه
      await Promise.all([loaded, minTime, reduce ? Promise.resolve() : introDone]);
      if (killed) return;

      if (reduce) gsap.to(root, { opacity: 0, duration: 0.5, onComplete: finish });
      else exit();
    };

    run();

    return () => {
      killed = true;
      window.clearTimeout(minTimer);
      introTl?.kill();
      exitTl?.kill();
      idle.forEach((t) => t.kill());
      unlock();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      dir="ltr"
      role="status"
      aria-label="در حال بارگذاری"
      className="fixed inset-0 z-[9999] touch-none overscroll-none"
    >
      <style>{`
        @keyframes siryx-ld-star { 0%, 100% { opacity: .15 } 50% { opacity: 1 } }
        .siryx-ld-star { animation: siryx-ld-star var(--d, 4s) ease-in-out var(--dl, 0s) infinite; }
        @media (prefers-reduced-motion: reduce) { .siryx-ld-star { animation: none } }
      `}</style>

      {/* ───── صحنه: با نور از چپ به راست کنار می‌رود ───── */}
      <div
        data-scene
        className="absolute inset-0 overflow-hidden"
        aria-hidden="true"
        style={{ background: `radial-gradient(120% 90% at 50% 40%, #0a0618 0%, ${BG} 70%)` }}
      >
        {/* مه‌ی بنفش آسمان */}
        <div
          data-haze
          className="absolute inset-0"
          style={{
            opacity: 0,
            background:
              "radial-gradient(55% 45% at 50% 42%, rgba(96,64,220,.2), transparent 70%), radial-gradient(75% 28% at 50% 76%, rgba(110,80,235,.28), transparent 70%), radial-gradient(42% 42% at 6% 30%, rgba(125,95,255,.2), transparent 70%)",
          }}
        />

        {/* ستاره‌ها */}
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" className={layer}>
          {STARS.map(([x, y, r, o], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={LAV_SOFT}
              opacity={o}
              className={i % 3 === 0 ? "siryx-ld-star" : undefined}
              style={i % 3 === 0 ? { "--d": `${3 + (i % 4)}s`, "--dl": `${(i * 0.37).toFixed(2)}s` } : undefined}
            />
          ))}
        </svg>

        {/* دریاچه: افق، بازتاب و موج‌های ریز */}
        <div data-water className="absolute inset-x-0 bottom-0" style={{ top: "73.9%", opacity: 0 }}>
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(70,48,170,.3), rgba(10,6,28,0) 55%, transparent)" }}
          />
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(170,145,255,.75) 50%, transparent)" }}
          />
          <div
            className="absolute inset-x-[15%] -top-[3%] h-[6%]"
            style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(150,120,255,.5), transparent)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "repeating-linear-gradient(to bottom, rgba(150,125,255,.06) 0 1px, transparent 1px 10px)",
              WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 85%)",
              maskImage: "linear-gradient(to bottom, #000, transparent 85%)",
            }}
          />
          {/* بازتاب نور روی آب */}
          <div
            data-reflect
            className="absolute inset-y-0 left-1/2 -ml-[8vw] w-[16vw] will-change-transform"
            style={{
              transformOrigin: "50% 0%",
              background: "linear-gradient(to bottom, rgba(170,140,255,.55), rgba(110,80,230,.2) 45%, transparent)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent)",
              maskImage: "linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent)",
            }}
          />
          <div
            className="absolute inset-y-0 left-1/2 -ml-[1.5vw] w-[3vw]"
            style={{
              background: "linear-gradient(to bottom, rgba(225,215,255,.5), rgba(160,130,255,.12) 40%, transparent 80%)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 50%, transparent)",
              maskImage: "linear-gradient(90deg, transparent, #000 50%, transparent)",
            }}
          />
        </div>

        {/* صخره‌های دو طرف افق */}
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMax slice" className={layer}>
          <g fill="#06040d">
            <path d="M0 662L38 664 74 676 112 688 168 690 214 706 262 712 318 722 390 739 330 750 220 752 120 752 0 760Z" />
            <path d="M1672 640L1630 646 1590 652 1556 668 1520 688 1470 704 1420 710 1366 722 1362 731 1480 750 1672 760Z" />
            <path d="M1170 696L1225 684 1290 672 1340 664 1400 650 1460 646 1520 656 1450 690 1380 700 1300 704 1230 700Z" fill="#0a0719" />
          </g>
          <g fill="none" strokeWidth="1" stroke={LAV} strokeOpacity="0.25">
            <path d="M0 662L38 664 74 676 112 688 168 690 214 706 262 712 318 722 390 739" />
            <path d="M1672 640L1630 646 1590 652 1556 668 1520 688 1470 704 1420 710 1366 722" />
          </g>
        </svg>

        {/* مه‌ی کنار صخره‌ها */}
        <div
          data-mist
          className="absolute will-change-transform"
          style={{
            left: "-8%",
            top: "63%",
            width: "38%",
            height: "16%",
            opacity: 0,
            background: "radial-gradient(ellipse at 45% 60%, rgba(125,100,240,.32), transparent 70%)",
            filter: "blur(18px)",
          }}
        />
        <div
          data-mist
          className="absolute will-change-transform"
          style={{
            right: "-8%",
            top: "62%",
            width: "34%",
            height: "16%",
            opacity: 0,
            background: "radial-gradient(ellipse at 55% 60%, rgba(125,100,240,.28), transparent 70%)",
            filter: "blur(18px)",
          }}
        />

        {/* هاله‌ی نرم پرتو */}
        <svg data-cone viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" className={layer} style={{ opacity: 0, filter: "blur(22px)" }}>
          <defs>
            <linearGradient id="siryx-ld-cone" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={VIOLET} stopOpacity="0.5" />
              <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-20 170C230 235 430 385 650 528C420 445 210 365 -20 345Z" fill="url(#siryx-ld-cone)" />
        </svg>

        {/* پرتو اصلی و منحنی‌های کم‌رنگ */}
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" className={layer} fill="none">
          <defs>
            <linearGradient id="siryx-ld-beam" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="640" y2="524">
              <stop offset="0" stopColor={VIOLET} stopOpacity="0.55" />
              <stop offset="0.4" stopColor={LAV} stopOpacity="1" />
              <stop offset="1" stopColor={LAV_SOFT} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[
            [64, 0.07],
            [30, 0.12],
            [14, 0.25],
            [5, 0.6],
            [1.8, 1],
          ].map(([w, o]) => (
            <path
              key={w}
              data-beam
              d={BEAM}
              pathLength="1"
              strokeDasharray="1 1"
              strokeDashoffset="1"
              strokeWidth={w}
              strokeOpacity={o}
              strokeLinecap="round"
              stroke="url(#siryx-ld-beam)"
            />
          ))}
          {CURVES.map(([d, o], i) => (
            <path
              key={i}
              data-curve
              d={d}
              pathLength="1"
              strokeDasharray="1 1"
              strokeDashoffset="1"
              strokeWidth="1.2"
              strokeOpacity={o}
              stroke={LAV}
            />
          ))}
        </svg>

        {/* تاریکی لبه‌ها */}
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.65) 100%)" }}
        />

        {/* ───── نشان S و اسم ───── */}
        <div
          className="absolute inset-x-0 flex flex-col items-center"
          style={{ top: "36%", "--s": "max(11vw, min(30vw, 18vh))" }}
        >
<div data-sw className="relative" style={{ width: "var(--s)", aspectRatio: "900 / 675", opacity: 0 }}>
  {/* درخشش بنفش پشت S */}
  <svg
    data-sglow
    viewBox="0 0 900 675"
    className="absolute inset-0 h-full w-full overflow-visible"
    style={{ opacity: 0, filter: "blur(calc(var(--s) * 0.09))" }}
  >
    <path d={S_ALL} fill={VIOLET} />
  </svg>

  {/* خودِ S */}
  <svg viewBox="0 0 900 675" className="relative h-full w-full overflow-visible">
    <defs>
      {/* نوار بالا: آبی‌بنفش چپ ← بنفش ← لاوندر روشن نوک راست */}
      <linearGradient id="siryx-ld-sa" gradientUnits="userSpaceOnUse" x1="70" y1="250" x2="900" y2="0">
        <stop offset="0" stopColor="#221A80" />
        <stop offset="0.1" stopColor="#3A35C8" />
        <stop offset="0.2" stopColor="#5B6BFF" />
        <stop offset="0.42" stopColor="#6A3DFF" />
        <stop offset="0.7" stopColor="#A05CFF" />
        <stop offset="0.88" stopColor="#D6B4FF" />
        <stop offset="1" stopColor="#F4EDFF" />
      </linearGradient>
      {/* درخشش سرخابی لبه‌ی پایین نوار بالا */}
      <linearGradient id="siryx-ld-sov" gradientUnits="userSpaceOnUse" x1="0" y1="90" x2="0" y2="172">
        <stop offset="0" stopColor="#BE46FF" stopOpacity="0" />
        <stop offset="1" stopColor="#CD5AFF" stopOpacity="0.5" />
      </linearGradient>
      {/* نوار وسط: تقریباً سیاه ← بنفش ← لاوندر */}
      <linearGradient id="siryx-ld-sb" gradientUnits="userSpaceOnUse" x1="305" y1="196" x2="705" y2="325">
        <stop offset="0" stopColor="#0A0419" />
        <stop offset="0.4" stopColor="#1C0A66" />
        <stop offset="0.72" stopColor="#4A1FE0" />
        <stop offset="1" stopColor="#9078FF" />
      </linearGradient>
      {/* قوس راست + نوار پایین: نوک چپ روشن ← بنفش ← تیره ← قوس لاوندر */}
      <linearGradient id="siryx-ld-sc" gradientUnits="userSpaceOnUse" x1="0" y1="675" x2="820" y2="420">
        <stop offset="0" stopColor="#ECE4FF" />
        <stop offset="0.16" stopColor="#B49CFF" />
        <stop offset="0.36" stopColor="#6E3FFF" />
        <stop offset="0.6" stopColor="#4A1FE6" />
        <stop offset="0.78" stopColor="#2B0F94" />
        <stop offset="0.9" stopColor="#7B63FF" />
        <stop offset="1" stopColor="#D9D1FF" />
      </linearGradient>
      <linearGradient id="siryx-ld-sd" gradientUnits="userSpaceOnUse" x1="640" y1="460" x2="770" y2="545">
        <stop offset="0" stopColor="#0A0320" />
        <stop offset="1" stopColor="#3B12B8" />
      </linearGradient>

      {/* برقی که روی S می‌لغزه */}
      <linearGradient id="siryx-ld-shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id="siryx-ld-smask" maskUnits="userSpaceOnUse" x="-40" y="-40" width="980" height="760">
        <path d={S_ALL} fill="#fff" />
      </mask>
    </defs>

    <path d={S_A} fill="url(#siryx-ld-sa)" />
    <path d={S_A} fill="url(#siryx-ld-sov)" />
    <path d={S_B} fill="url(#siryx-ld-sb)" />
    <path d={S_C} fill="url(#siryx-ld-sc)" />
    <path d={S_D} fill="url(#siryx-ld-sd)" opacity="0.95" />

    {/* لبه‌ی نازک بنفش دور نوار بالا و پایین */}
    <g fill="none" stroke="#7A4DFF" strokeOpacity="0.9" strokeWidth="4" strokeLinejoin="round">
      <path d={S_A} />
      <path d={S_C} />
    </g>

    <g mask="url(#siryx-ld-smask)">
      <rect data-shine x="-350" y="-40" width="240" height="760" fill="url(#siryx-ld-shine)" transform="skewX(-20)" />
    </g>
  </svg>
</div>
          <div
            className="flex"
            style={{
              marginTop: "calc(var(--s) * 0.22)",
              fontSize: "calc(var(--s) * 0.16)",
              gap: "1.15em",
              color: LAV_SOFT,
              textShadow: "0 0 14px rgba(155,120,255,.55)",
            }}
          >
            {name.split("").map((ch, i) => (
              <span key={i} data-letter className="inline-block font-michroma" style={{ opacity: 0 }}>
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* لبه‌ی روشن نور که موقع نمایان شدن سایت از چپ به راست می‌ره */}
      <div
        data-band
        className="pointer-events-none absolute inset-y-0 left-0 will-change-transform"
        style={{
          width: "42vw",
          opacity: 0,
          transform: "translate3d(-100vw,0,0)",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(110,80,240,.14) 45%, rgba(190,165,255,.5) 74%, rgba(255,255,255,.9) 80%, rgba(170,140,255,.28) 88%, transparent 100%)",
        }}
      />
    </div>
  );
}
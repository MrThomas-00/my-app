"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * لودر سینمایی SIRYX (دارک و لایت)
 *  ۱) پرتو بنفش از لبه‌ی چپ می‌آد و تا وسط صفحه کشیده می‌شه
 *  ۲) نشان S و بعد حروف SIRYX ظاهر می‌شن (روی دریاچه‌ی مه‌آلود با تپه‌های دو طرف)
 *  ۳) وقتی صفحه آماده شد، نور به سمت راست پخش می‌شه و سایت نمایان می‌شه
 *
 * تم: از روی <html data-theme="light"> یا <html class="light"> تشخیص داده می‌شه (پیش‌فرض دارک).
 *
 * پراپ‌ها: name (پیش‌فرض "SIRYX")، minDuration (پیش‌فرض 2400)، oncePerSession (پیش‌فرض false)
 * رویدادهای window: "siryx:reveal" و "siryx:loaded"
 * فونت اسم: کلاس font-michroma
 */

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// رنگ‌های خودِ نشان S (در هر دو تم یکی هستن)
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

// شکل S (ریبون تاشده) روی بوم ۹۰۰×۶۷۵
const S_A =
  "M345 0L900 0 740 152C722 168 706 170 688 170L385 170C348 170 322 180 305 196L145 322C100 305 68 262 70 215C72 160 150 70 235 28C275 8 310 0 345 0Z";
const S_B = "M305 196L705 325 640 460 145 322Z";
const S_C =
  "M705 325C775 350 822 390 820 440C818 490 795 525 770 545C745 590 685 645 595 675L0 675 165 522C180 508 195 503 215 502L555 502C600 502 622 488 640 460Z";
const S_D =
  "M640 460L770 520C774 534 768 546 758 553C720 575 650 540 600 512C620 500 632 482 640 460Z";
const S_ALL = `${S_A} ${S_B} ${S_C}`;

// ───── ستاره‌های ریز آسمان (ثابت) ─────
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

// ───── تپه‌ها و صخره‌ها: ساخته‌شده با نویز (همیشه یکسان، پس سرور و کلاینت یکی‌ان) ─────
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smooth = (t) => t * t * (3 - 2 * t);

// نویز یک‌بعدی چندلایه (خروجی تقریباً بین ۰ و ۱)
function makeNoise(seed, octaves) {
  const rnd = mulberry(seed);
  const tables = Array.from({ length: octaves }, () => Array.from({ length: 64 }, rnd));
  return (x) => {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    let f = 1;
    for (let o = 0; o < octaves; o++) {
      const p = x * f;
      const i = Math.floor(p);
      const t = smooth(p - i);
      const a = tables[o][((i % 64) + 64) % 64];
      const b = tables[o][(((i + 1) % 64) + 64) % 64];
      sum += (a + (b - a) * t) * amp;
      norm += amp;
      amp *= 0.5;
      f *= 2;
    }
    return sum / norm;
  };
}

const pt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

// عبور منحنی نرم از نقطه‌ها (k کوچک‌تر = زاویه‌دارتر و سنگی‌تر)
function seg(pts, k) {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += `C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return d;
}

// یک تپه: از لبه‌ی صفحه (from) تا نوک روی افق (to)
function hill({ seed, from, to, base, peak, shore = 8, k = 1 / 6, octaves = 4, scale = 4, step = 14 }) {
  const dir = Math.sign(to - from);
  const len = Math.abs(to - from);
  const count = Math.max(4, Math.round(len / step));
  const n = makeNoise(seed, octaves);
  const m = makeNoise(seed + 99, 3);

  const top = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const h = peak * Math.pow(1 - t, 1.35) * (0.45 + n(t * scale));
    top.push([from + dir * len * t, base - Math.min(h, peak * 1.25)]);
  }
  const bottom = []; // خط ساحل ناصاف
  for (let i = count; i >= 0; i--) {
    const t = i / count;
    bottom.push([from + dir * len * t, base + shore * (0.4 + m(t * 7))]);
  }

  const ridge = `M${pt(top[0])}${seg(top, k)}`;
  return { ridge, fill: `${ridge}L${pt(bottom[0])}${seg(bottom, k)}Z` };
}

const HILLS = {
  farL: hill({ seed: 11, from: -40, to: 640, base: 697, peak: 48, k: 1 / 6, octaves: 3, scale: 3 }),
  midL: hill({ seed: 23, from: -40, to: 480, base: 707, peak: 80, k: 1 / 7, octaves: 4, scale: 4 }),
  nearL: hill({ seed: 37, from: -40, to: 410, base: 748, peak: 96, k: 1 / 9, octaves: 5, scale: 5, shore: 6 }),
  farR: hill({ seed: 51, from: 1712, to: 1040, base: 697, peak: 54, k: 1 / 6, octaves: 3, scale: 3 }),
  midR: hill({ seed: 67, from: 1712, to: 1180, base: 707, peak: 74, k: 1 / 7, octaves: 4, scale: 4 }),
  nearR: hill({ seed: 83, from: 1712, to: 1290, base: 752, peak: 112, k: 1 / 9, octaves: 5, scale: 5, shore: 6 }),
};

const layer = "pointer-events-none absolute inset-0 h-full w-full";

// ───── رنگ‌های دو تم (برای عوض کردن ظاهر، فقط این‌ها رو تغییر بده) ─────
const THEME_CSS = `
  .siryx-ld {
    --ld-scene-bg: radial-gradient(120% 90% at 50% 40%, #0a0618 0%, #04020a 70%);
    --ld-haze:
      radial-gradient(55% 45% at 50% 42%, rgba(96,64,220,.2), transparent 70%),
      radial-gradient(75% 28% at 50% 76%, rgba(110,80,235,.28), transparent 70%),
      radial-gradient(42% 42% at 6% 30%, rgba(125,95,255,.2), transparent 70%);
    --ld-star-o: 1;
    --ld-water-body: linear-gradient(to bottom, rgba(70,48,170,.3), rgba(10,6,28,0) 55%, transparent);
    --ld-horizon: linear-gradient(90deg, transparent, rgba(170,145,255,.75) 50%, transparent);
    --ld-horizon-glow: radial-gradient(ellipse 50% 50% at 50% 50%, rgba(150,120,255,.5), transparent);
    --ld-ripple: rgba(150,125,255,.06);
    --ld-reflect: linear-gradient(to bottom, rgba(170,140,255,.55), rgba(110,80,230,.2) 45%, transparent);
    --ld-reflect-core: linear-gradient(to bottom, rgba(225,215,255,.5), rgba(160,130,255,.12) 40%, transparent 80%);
    --ld-far: #17113a;
    --ld-mid: #0d0925;
    --ld-near-top: #080519;
    --ld-near-bot: #04020b;
    --ld-rim: rgba(160,135,255,.32);
    --ld-hill-refl: .18;
    --ld-mist: rgba(125,100,240,.32);
    --ld-mist2: rgba(125,100,240,.28);
    --ld-beam-a: #7C5CFF;
    --ld-beam-b: #B9A6FF;
    --ld-beam-c: #E6DEFF;
    --ld-cone-so: .5;
    --ld-curve: #B9A6FF;
    --ld-vignette: radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.65) 100%);
    --ld-word: #E6DEFF;
    --ld-word-shadow: 0 0 14px rgba(155,120,255,.55);
    --ld-sglow-k: 1;
    --ld-s-filter: none;
    --ld-band: linear-gradient(90deg, transparent 0%, rgba(110,80,240,.14) 45%, rgba(190,165,255,.5) 74%, rgba(255,255,255,.9) 80%, rgba(170,140,255,.28) 88%, transparent 100%);
  }

  /* لایت مود: اگه سایتت لایت مود رو با چیز دیگه‌ای فعال می‌کنه، این سلکتور رو عوض کن */
  :root[data-theme="light"] .siryx-ld,
  :root.light .siryx-ld {
    --ld-scene-bg: radial-gradient(120% 90% at 50% 40%, #fdfcff 0%, #ece7fb 70%, #e2dbf7 100%);
    --ld-haze:
      radial-gradient(55% 45% at 50% 42%, rgba(124,92,255,.16), transparent 70%),
      radial-gradient(75% 28% at 50% 76%, rgba(124,92,255,.2), transparent 70%),
      radial-gradient(42% 42% at 6% 30%, rgba(124,92,255,.14), transparent 70%);
    --ld-star-o: 0;
    --ld-water-body: linear-gradient(to bottom, rgba(124,92,255,.22), rgba(124,92,255,.05) 55%, transparent);
    --ld-horizon: linear-gradient(90deg, transparent, rgba(109,74,255,.55) 50%, transparent);
    --ld-horizon-glow: radial-gradient(ellipse 50% 50% at 50% 50%, rgba(124,92,255,.32), transparent);
    --ld-ripple: rgba(109,74,255,.09);
    --ld-reflect: linear-gradient(to bottom, rgba(124,92,255,.4), rgba(124,92,255,.14) 45%, transparent);
    --ld-reflect-core: linear-gradient(to bottom, rgba(255,255,255,.9), rgba(180,160,255,.2) 40%, transparent 80%);
    --ld-far: #d6cff0;
    --ld-mid: #bdb3e3;
    --ld-near-top: #a59ad3;
    --ld-near-bot: #8478c0;
    --ld-rim: rgba(255,255,255,.75);
    --ld-hill-refl: .28;
    --ld-mist: rgba(255,255,255,.75);
    --ld-mist2: rgba(255,255,255,.7);
    --ld-beam-a: #6D4AFF;
    --ld-beam-b: #8F74FF;
    --ld-beam-c: #C9BDFF;
    --ld-cone-so: .35;
    --ld-curve: #7C5CFF;
    --ld-vignette: radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(110,90,190,.22) 100%);
    --ld-word: #2A1E66;
    --ld-word-shadow: 0 0 18px rgba(124,92,255,.25);
    --ld-sglow-k: .55;
    --ld-s-filter: drop-shadow(0 4px 14px rgba(90,60,200,.35));
    --ld-band: linear-gradient(90deg, transparent 0%, rgba(124,92,255,.1) 45%, rgba(124,92,255,.32) 74%, rgba(255,255,255,.95) 80%, rgba(124,92,255,.22) 88%, transparent 100%);
  }

  @keyframes siryx-ld-star { 0%, 100% { opacity: .15 } 50% { opacity: 1 } }
  .siryx-ld-star { animation: siryx-ld-star var(--d, 4s) ease-in-out var(--dl, 0s) infinite; }
  @media (prefers-reduced-motion: reduce) { .siryx-ld-star { animation: none } }
`;

export default function Loader({
  name = "SIRYX",
  minDuration = 2400,
  oncePerSession = false,
}) {
  const rootRef = useRef(null);
  const [done, setDone] = useState(false);

  useIsoLayoutEffect(() => {
    if (document.querySelector("[data-no-loader]")) {
      window.__siryxLoaded = true;
      setDone(true);
      return;
    }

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
        .fromTo(shine, { attr: { x: -350 } }, { attr: { x: 1150 }, duration: 1.4, ease: "power2.inOut" }, 1.5)
        // اسم: حرف‌به‌حرف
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
      className="siryx-ld fixed inset-0 z-[9999] touch-none overscroll-none"
    >
      <style>{THEME_CSS}</style>

      {/* ───── صحنه: با نور از چپ به راست کنار می‌رود ───── */}
      <div
        data-scene
        className="absolute inset-0 overflow-hidden"
        aria-hidden="true"
        style={{ background: "var(--ld-scene-bg)" }}
      >
        {/* مه‌ی بنفش آسمان */}
        <div data-haze className="absolute inset-0" style={{ opacity: 0, background: "var(--ld-haze)" }} />

        {/* ستاره‌ها (در لایت مود پنهان) */}
        <svg
          viewBox="0 0 1672 941"
          preserveAspectRatio="xMidYMid slice"
          className={layer}
          style={{ opacity: "var(--ld-star-o)" }}
        >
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
          <div className="absolute inset-0" style={{ background: "var(--ld-water-body)" }} />
          <div className="absolute inset-x-0 top-0 h-px" style={{ background: "var(--ld-horizon)" }} />
          <div className="absolute inset-x-[15%] -top-[3%] h-[6%]" style={{ background: "var(--ld-horizon-glow)" }} />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "repeating-linear-gradient(to bottom, var(--ld-ripple) 0 1px, transparent 1px 10px)",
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
              background: "var(--ld-reflect)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent)",
              maskImage: "linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent)",
            }}
          />
          <div
            className="absolute inset-y-0 left-1/2 -ml-[1.5vw] w-[3vw]"
            style={{
              background: "var(--ld-reflect-core)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 50%, transparent)",
              maskImage: "linear-gradient(90deg, transparent, #000 50%, transparent)",
            }}
          />
        </div>

        {/* تپه‌های دور (محو و هوایی) */}
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMax slice" className={layer}>
          <path d={HILLS.farL.fill} style={{ fill: "var(--ld-far)" }} />
          <path d={HILLS.farR.fill} style={{ fill: "var(--ld-far)" }} />
        </svg>

        {/* مه بین لایه‌های تپه */}
        <div
          data-mist
          className="absolute will-change-transform"
          style={{
            left: "-8%",
            top: "63%",
            width: "38%",
            height: "16%",
            opacity: 0,
            background: "radial-gradient(ellipse at 45% 60%, var(--ld-mist), transparent 70%)",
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
            background: "radial-gradient(ellipse at 55% 60%, var(--ld-mist2), transparent 70%)",
            filter: "blur(18px)",
          }}
        />

        {/* تپه‌های میانی و صخره‌های نزدیک + بازتابشون روی آب */}
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMax slice" className={layer}>
          <defs>
            <linearGradient id="siryx-ld-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--ld-near-top)" }} />
              <stop offset="1" style={{ stopColor: "var(--ld-near-bot)" }} />
            </linearGradient>
            <linearGradient id="siryx-ld-rfade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
            <mask id="siryx-ld-rmask" maskUnits="userSpaceOnUse" x="0" y="740" width="1672" height="170">
              <rect x="0" y="740" width="1672" height="170" fill="url(#siryx-ld-rfade)" />
            </mask>
          </defs>

          {/* بازتاب (وارونه حول خط ساحل، محو‌شونده به سمت پایین) */}
          <g mask="url(#siryx-ld-rmask)" style={{ opacity: "var(--ld-hill-refl)" }}>
            <g transform="translate(0 1500) scale(1 -1)">
              <path d={HILLS.midL.fill} style={{ fill: "var(--ld-mid)" }} />
              <path d={HILLS.midR.fill} style={{ fill: "var(--ld-mid)" }} />
              <path d={HILLS.nearL.fill} style={{ fill: "var(--ld-near-top)" }} />
              <path d={HILLS.nearR.fill} style={{ fill: "var(--ld-near-top)" }} />
            </g>
          </g>

          <path d={HILLS.midL.fill} style={{ fill: "var(--ld-mid)" }} />
          <path d={HILLS.midR.fill} style={{ fill: "var(--ld-mid)" }} />
          <path d={HILLS.nearL.fill} fill="url(#siryx-ld-near)" />
          <path d={HILLS.nearR.fill} fill="url(#siryx-ld-near)" />

          {/* لبه‌ی نورِ آسمان روی خط افق تپه‌ها */}
          <g fill="none" strokeLinejoin="round">
            <path d={HILLS.midL.ridge} strokeWidth="1" strokeOpacity="0.6" style={{ stroke: "var(--ld-rim)" }} />
            <path d={HILLS.midR.ridge} strokeWidth="1" strokeOpacity="0.6" style={{ stroke: "var(--ld-rim)" }} />
            <path d={HILLS.nearL.ridge} strokeWidth="1.2" style={{ stroke: "var(--ld-rim)" }} />
            <path d={HILLS.nearR.ridge} strokeWidth="1.2" style={{ stroke: "var(--ld-rim)" }} />
          </g>
        </svg>

        {/* هاله‌ی نرم پرتو */}
        <svg data-cone viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" className={layer} style={{ opacity: 0, filter: "blur(22px)" }}>
          <defs>
            <linearGradient id="siryx-ld-cone" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" style={{ stopColor: "var(--ld-beam-a)", stopOpacity: "var(--ld-cone-so)" }} />
              <stop offset="1" style={{ stopColor: "var(--ld-beam-a)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path d="M-20 170C230 235 430 385 650 528C420 445 210 365 -20 345Z" fill="url(#siryx-ld-cone)" />
        </svg>

        {/* پرتو اصلی و منحنی‌های کم‌رنگ */}
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" className={layer} fill="none">
          <defs>
            <linearGradient id="siryx-ld-beam" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="640" y2="524">
              <stop offset="0" style={{ stopColor: "var(--ld-beam-a)", stopOpacity: 0.55 }} />
              <stop offset="0.4" style={{ stopColor: "var(--ld-beam-b)", stopOpacity: 1 }} />
              <stop offset="1" style={{ stopColor: "var(--ld-beam-c)", stopOpacity: 0 }} />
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
              style={{ stroke: "var(--ld-curve)" }}
            />
          ))}
        </svg>

        {/* تاریکی/سایه‌ی لبه‌ها */}
        <div className="absolute inset-0" style={{ background: "var(--ld-vignette)" }} />

        {/* ───── نشان S و اسم ───── */}
        <div
          className="absolute inset-x-0 flex flex-col items-center"
          style={{ top: "36%", "--s": "max(11vw, min(30vw, 18vh))" }}
        >
          <div data-sw className="relative" style={{ width: "var(--s)", aspectRatio: "900 / 675", opacity: 0 }}>
            {/* درخشش بنفش پشت S */}
            <div className="absolute inset-0" style={{ opacity: "var(--ld-sglow-k)" }}>
              <svg
                data-sglow
                viewBox="0 0 900 675"
                className="absolute inset-0 h-full w-full overflow-visible"
                style={{ opacity: 0, filter: "blur(calc(var(--s) * 0.09))" }}
              >
                <path d={S_ALL} fill={VIOLET} />
              </svg>
            </div>

            {/* خودِ S */}
            <svg
              viewBox="0 0 900 675"
              className="relative h-full w-full overflow-visible"
              style={{ filter: "var(--ld-s-filter)" }}
            >
              <defs>
                <linearGradient id="siryx-ld-sa" gradientUnits="userSpaceOnUse" x1="70" y1="250" x2="900" y2="0">
                  <stop offset="0" stopColor="#221A80" />
                  <stop offset="0.1" stopColor="#3A35C8" />
                  <stop offset="0.2" stopColor="#5B6BFF" />
                  <stop offset="0.42" stopColor="#6A3DFF" />
                  <stop offset="0.7" stopColor="#A05CFF" />
                  <stop offset="0.88" stopColor="#D6B4FF" />
                  <stop offset="1" stopColor="#F4EDFF" />
                </linearGradient>
                <linearGradient id="siryx-ld-sov" gradientUnits="userSpaceOnUse" x1="0" y1="90" x2="0" y2="172">
                  <stop offset="0" stopColor="#BE46FF" stopOpacity="0" />
                  <stop offset="1" stopColor="#CD5AFF" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="siryx-ld-sb" gradientUnits="userSpaceOnUse" x1="305" y1="196" x2="705" y2="325">
                  <stop offset="0" stopColor="#0A0419" />
                  <stop offset="0.4" stopColor="#1C0A66" />
                  <stop offset="0.72" stopColor="#4A1FE0" />
                  <stop offset="1" stopColor="#9078FF" />
                </linearGradient>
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
              color: "var(--ld-word)",
              textShadow: "var(--ld-word-shadow)",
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
          background: "var(--ld-band)",
        }}
      />
    </div>
  );
}
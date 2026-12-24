"use client";

import Link from 'next/link'
import { Fragment, useEffect, useRef, useState } from "react";
import LavaLink from "./LavaLink";
import ParticleRays from "./ParticleRays";
import gsap from "gsap";

const LINES = [
  {
    text: "ما فقط نمی‌سازیم",
    size: "text-[clamp(2rem,6.2vw,5.5rem)] leading-[1.2]",
  },
  {
    text: "اثر می‌ذاریم",
    size: "text-[clamp(1.55rem,4.3vw,3.8rem)] leading-[1.3]",
  },
];

const ACCENT = "اثر";
const SUBTITLE = "از یه ایده شروع می‌کنیم و با طراحی و توسعه، بهش شکل می‌دیم";

const OVERLAY = [

  "linear-gradient(to bottom, color-mix(in srgb, var(--color-bg) 48%, transparent) 0%, transparent 24%) ",
  "radial-gradient(ellipse 65% 60% at 50% 48%, color-mix(in srgb, var(--color-bg) 24%, transparent) 0%, transparent 100%)",
].join(",");

// o = شفافیت ، blur = محوی. برگ‌های کوچیک‌تر دورتر دیده می‌شن
const LEAVES = [
  { x: "6%", y: "28%", w: 56, r: -22, o: 0.95, blur: 0 },
  { x: "17%", y: "39%", w: 30, r: 28, o: 0.55, blur: 1.2 },
  { x: "22%", y: "60%", w: 26, r: -38, o: 0.45, blur: 1.5 },
  { x: "13%", y: "72%", w: 24, r: 14, o: 0.4, blur: 1.8 },
  { x: "80%", y: "48%", w: 42, r: 22, o: 0.75, blur: 0.5 },
  { x: "73%", y: "66%", w: 28, r: -16, o: 0.5, blur: 1.4 },
  { x: "86%", y: "70%", w: 52, r: 32, o: 0.9, blur: 0 },
];

const LEAF_SCALE = 1.35; // اندازه برگ‌ها
const WIND_RADIUS = 200; // فاصله‌ای که موس روی برگ اثر می‌ذاره (px)
const WIND_POWER = 0.035; // شدت باد موس
const PARALLAX = 10; // جابه‌جایی خیلی ملایم با موس در کل صفحه (px)

const SILVER =
  "bg-linear-to-b from-[#F4F2ED] via-[#C9C9C4] to-[#8D9599] bg-clip-text text-transparent [html[data-theme='light']_&]:bg-linear-to-b [html[data-theme='light']_&]:from-[#292724] [html[data-theme='light']_&]:via-[#45413B] [html[data-theme='light']_&]:to-[#625C55]";

const ACCENT_TEXT =
  "text-[var(--color-primary)] [text-shadow:0_0_30px_var(--color-glow)] [html[data-theme='light']_&]:[text-shadow:none]";

// هاله نور گرم، فقط برای موبایل
const MOBILE_GLOW = [
  "radial-gradient(ellipse 85% 30% at 50% 45%, color-mix(in srgb, var(--color-primary) 24%, transparent) 0%, transparent 70%)",
  "radial-gradient(ellipse 75% 34% at 100% 74%, color-mix(in srgb, var(--color-primary) 18%, transparent) 0%, transparent 70%)",
  "radial-gradient(ellipse 60% 26% at 0% 22%, color-mix(in srgb, var(--color-primary) 14%, transparent) 0%, transparent 70%)",
].join(",");

// حلقه و برگ‌ها. توی موبایل فقط یک برگ ثابت و هاله نور رندر می‌شه و بقیه اصلاً توی DOM نیستن.
function HeroDecor({ start }) {
  const [isDesktop, setIsDesktop] = useState(null);
  const ringRef = useRef(null);
  const leafRefs = useRef([]);
  const glowRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  // موبایل: بدون حرکت، فقط فید
  useEffect(() => {
    if (isDesktop !== false || !start) return;

    const leaf = leafRefs.current[0];
    const glow = glowRef.current;

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(glow, { autoAlpha: 1 });
        gsap.set(leaf, { autoAlpha: LEAVES[0].o });
        return;
      }

      // هاله همزمان با افتادن قطره روشن می‌شه و بعد آروم نفس می‌کشه
      gsap
        .timeline({ delay: 1.25 })
        .fromTo(glow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.8, ease: "power2.out" })
        .to(glow, { autoAlpha: 0.45, duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true });

      gsap.fromTo(
        leaf,
        { autoAlpha: 0 },
        { autoAlpha: LEAVES[0].o, duration: 2.2, ease: "power2.out", delay: 2.1 }
      );
    });

    return () => ctx.revert();
  }, [isDesktop, start]);

  useEffect(() => {
    if (!isDesktop || !start) return;

    const leaves = leafRefs.current.filter(Boolean);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let removeListeners = () => {};

    const ctx = gsap.context(() => {
      leaves.forEach((el, i) => gsap.set(el, { rotation: LEAVES[i].r }));

      if (reduceMotion) {
        gsap.set(ringRef.current, { autoAlpha: 1 });
        leaves.forEach((el, i) => gsap.set(el, { autoAlpha: LEAVES[i].o }));
        return;
      }

      gsap.fromTo(
        ringRef.current,
        { autoAlpha: 0, scale: 0.92 },
        { autoAlpha: 1, scale: 1, duration: 1.6, ease: "power2.out", delay: 1.55 }
      );

      // فید نرم ورود، بدون پرش
      gsap.fromTo(
        leaves,
        { autoAlpha: 0, scale: 0.85 },
        {
          autoAlpha: (i) => LEAVES[i].o,
          scale: 1,
          duration: 2.2,
          ease: "power2.out",
          stagger: { each: 0.18, from: "random" },
          delay: 2.1,
        }
      );

      if (!hasMouse) return;

      const bodies = leaves.map((el, i) => ({
        el,
        r: LEAVES[i].r,
        depth: LEAVES[i].w / 56,
        x: 0,
        y: 0,
        a: 0,
        vx: 0,
        vy: 0,
        va: 0,
        setX: gsap.quickSetter(el, "x", "px"),
        setY: gsap.quickSetter(el, "y", "px"),
        setA: gsap.quickSetter(el, "rotation", "deg"),
      }));

      const pointer = { nx: 0, ny: 0, last: null };
      const clamp = gsap.utils.clamp;

      // حرکت سریع موس نزدیک یه برگ مثل باد هلش می‌ده
      const onMove = (e) => {
        pointer.nx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ny = (e.clientY / window.innerHeight) * 2 - 1;

        const last = pointer.last;
        pointer.last = { x: e.clientX, y: e.clientY };
        if (!last) return;

        const dx = clamp(-40, 40, e.clientX - last.x);
        const dy = clamp(-40, 40, e.clientY - last.y);

        bodies.forEach((b) => {
          const box = b.el.offsetParent.getBoundingClientRect();
          const cx = box.left + b.el.offsetLeft + b.el.offsetWidth / 2 + b.x;
          const cy = box.top + b.el.offsetTop + b.el.offsetHeight / 2 + b.y;
          const near = 1 - Math.hypot(e.clientX - cx, e.clientY - cy) / WIND_RADIUS;
          if (near <= 0) return;

          const force = near * near * WIND_POWER;
          b.vx += dx * force;
          b.vy += dy * force;
          b.va += (dx - dy) * force * 0.35;
        });
      };

      const onLeave = () => {
        pointer.nx = 0;
        pointer.ny = 0;
        pointer.last = null;
      };

      // فنر: هر برگ آروم تاب می‌خوره و برمی‌گرده سر جاش
      const tick = () => {
        const dt = Math.min(gsap.ticker.deltaRatio(60), 2);
        const damping = Math.pow(0.91, dt);

        bodies.forEach((b) => {
          // برگ‌های سنگین‌تر (بزرگ‌تر) کندتر برمی‌گردن، پس همه با هم تکون نمی‌خورن
          const stiffness = 0.016 - b.depth * 0.008;
          const tx = -pointer.nx * PARALLAX * b.depth;
          const ty = -pointer.ny * PARALLAX * b.depth;

          b.vx = (b.vx + (tx - b.x) * stiffness * dt) * damping;
          b.vy = (b.vy + (ty - b.y) * stiffness * dt) * damping;
          b.va = (b.va - b.a * stiffness * dt) * damping;

          b.x = clamp(-50, 50, b.x + b.vx * dt);
          b.y = clamp(-50, 50, b.y + b.vy * dt);
          b.a = clamp(-28, 28, b.a + b.va * dt);

          b.setX(b.x);
          b.setY(b.y);
          b.setA(b.r + b.a);
        });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
      gsap.ticker.add(tick);

      removeListeners = () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
        gsap.ticker.remove(tick);
      };
    });

    return () => {
      removeListeners();
      ctx.revert();
    };
  }, [isDesktop, start]);

  if (isDesktop === null) return null;

  const leaves = isDesktop ? LEAVES : LEAVES.slice(0, 1);

  return (
    <>
      {isDesktop && (
        <span
          ref={ringRef}
          className="
            pointer-events-none absolute inset-0 z-[1]
            m-auto h-[80%] w-[min(78vw,1250px)]
            rounded-[50%] border border-[var(--color-primary)]/10
            opacity-0 [html[data-theme='light']_&]:border-[var(--color-primary)]/15
          "
        />
      )}

      {!isDesktop && (
        <span
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-0"
          style={{ backgroundImage: MOBILE_GLOW }}
        />
      )}

      {leaves.map((l, i) => (
        <img
          key={`${isDesktop}-${i}`}
          ref={(el) => {
            leafRefs.current[i] = el;
          }}
          src={`/details/Golden-${(i % 4) + 1}.png`}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute z-[2] opacity-0 will-change-transform"
          style={{
            left: l.x,
            top: l.y,
            width: l.w * LEAF_SCALE,
            height: "auto",
            filter: `blur(${l.blur}px) drop-shadow(0 0 12px var(--color-glow))`,
            transform: isDesktop ? undefined : `rotate(${l.r}deg)`,
          }}
        />
      ))}
    </>
  );
}

export default function Hero() {
  const root = useRef(null);
  const [isLightMode, setIsLightMode] = useState(false);
  const [introStarted, setIntroStarted] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const updateTheme = () => setIsLightMode(html.getAttribute("data-theme") === "light");

    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(html, { attributes: true, attributeFilter: ["data-theme"] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ctx;
    let cancelled = false;

    const play = () => {
      if (cancelled || ctx || !root.current) return;

      setIntroStarted(true);

      ctx = gsap.context(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          gsap.set(".hero-word, .hero-fade, .hero-line", { autoAlpha: 1 });
          return;
        }

        const stage = root.current.querySelector(".hero-stage");

        const dist =
          stage.getBoundingClientRect().top +
          stage.offsetHeight / 2 -
          root.current.getBoundingClientRect().top;

        const k = window.innerWidth < 768 ? 0.6 : 1;

        gsap.set(".hero-ripple, .hero-flash, .hero-splash", {
          xPercent: -50,
          yPercent: -50,
        });

        gsap.set(".hero-drop", {
          xPercent: -50,
          yPercent: -100,
          y: -dist,
          scaleX: 0.8,
          scaleY: 1.2,
          transformOrigin: "50% 100%",
        });

        gsap.fromTo(
          ".hero-wheel",
          { y: 0, autoAlpha: 1 },
          {
            y: 5,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power1.in",
            repeat: -1,
            repeatDelay: 0.3,
          }
        );

        gsap.fromTo(
          ".hero-brand-text",
          { backgroundPosition: "100% 0" },
          {
            backgroundPosition: "0% 0",
            duration: 2.6,
            ease: "power1.inOut",
            repeat: -1,
            repeatDelay: 1.2,
          }
        );

        gsap.fromTo(
          ".hero-brand-glow",
          { autoAlpha: 0.15 },
          {
            autoAlpha: 0.45,
            duration: 1.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        );

        const FALL = 1;
        const tl = gsap.timeline({ delay: 0.25 });

        tl.to(".hero-drop", { autoAlpha: 1, duration: 0.1 }, 0)
          .to(
            ".hero-drop",
            {
              y: 0,
              scaleX: 0.7,
              scaleY: 1.8,
              duration: FALL,
              ease: "power2.in",
            },
            0
          )
          .addLabel("impact", FALL);

        tl.to(
          ".hero-drop",
          {
            scaleX: 2.8,
            scaleY: 0.06,
            autoAlpha: 0,
            duration: 0.16,
            ease: "power2.out",
          },
          "impact"
        );

        tl.fromTo(
          ".hero-flash",
          { scale: 0.3, autoAlpha: 0.5 },
          {
            scale: 1.2,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power2.out",
            immediateRender: false,
          },
          "impact"
        );

        gsap.utils.toArray(".hero-ripple").forEach((ring, i) => {
          const at = `impact+=${i * 0.16}`;

          tl.fromTo(
            ring,
            { scale: 0.04 },
            {
              scale: 1 - i * 0.18,
              duration: 1.8,
              ease: "expo.out",
              immediateRender: false,
            },
            at
          ).fromTo(
            ring,
            { autoAlpha: 0.9 - i * 0.22 },
            {
              autoAlpha: 0,
              duration: 1.6,
              ease: "power2.in",
              immediateRender: false,
            },
            at
          );
        });

        gsap.utils.toArray(".hero-splash").forEach((el, i) => {
          const dx = ((i - 3.5) * 26 + gsap.utils.random(-8, 8)) * k;
          const up =
            (95 - Math.abs(i - 3.5) * 12 + gsap.utils.random(0, 25)) * k;

          tl.fromTo(
            el,
            {
              x: 0,
              y: 0,
              scale: gsap.utils.random(0.7, 1.3),
              autoAlpha: 1,
            },
            {
              x: dx * 0.55,
              y: -up,
              duration: 0.38,
              ease: "power2.out",
              immediateRender: false,
            },
            "impact+=0.04"
          ).to(
            el,
            {
              x: dx,
              y: 6 * k,
              autoAlpha: 0,
              duration: 0.55,
              ease: "power2.in",
            },
            "impact+=0.42"
          );
        });

        tl.fromTo(
          ".hero-word",
          { y: 30, autoAlpha: 0, filter: "blur(12px)" },
          {
            y: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 0.85,
            ease: "power3.out",
            stagger: { each: 0.08, from: "center" },
            clearProps: "filter",
          },
          "impact+=0.12"
        )
          .fromTo(
            ".hero-line",
            { scaleX: 0, autoAlpha: 0 },
            {
              scaleX: 1,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
            },
            "impact+=0.85"
          )
          .fromTo(
            ".hero-fade",
            { y: 16, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.15,
            },
            "impact+=1"
          );
      }, root);
    };

    let fallbackTimer = 0;
    const onLoaded = () => {
      window.clearTimeout(fallbackTimer);
      play();
    };

    if (
      window.__siryxLoaded ||
      document.documentElement.getAttribute("data-loader") === "done"
    ) {
      play();
    } else {
      window.addEventListener("siryx:loader-complete", onLoaded, { once: true });
      fallbackTimer = window.setTimeout(play, 13000);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("siryx:loader-complete", onLoaded);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      dir="rtl"
      className="relative flex h-screen min-h-[640px] w-full select-none items-center justify-center overflow-x-clip bg-[var(--color-bg)] pb-20 pt-24 text-[var(--color-text)]"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <ParticleRays
          color={isLightMode ? "#C96A1B" : "#ff9e38"}
          particleColor={isLightMode ? "#9A4B12" : "#ffe6ad"}
          angle={54}
          spread={0.85}
          particleCount={5000}
          sparkle={1}
          rippleStrength={1}
          intro
          intensity={isLightMode ? 1.25 : 1}
          length={2}
          originX={0.08}
          rayCount={9}
          particleSize={1.35}
          speed={0.55}
          hoverRadius={0.16}
          rippleSpeed={1}
          introDuration={1.6}
          lightMode={isLightMode}
          className="h-full w-full"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[1] [html[data-theme='light']_&]:opacity-0"
        style={{ backgroundImage: OVERLAY }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[240px]"
        style={{ background: "linear-gradient(to bottom, transparent 0%, var(--color-bg) 100%)" }}
      />

      <HeroDecor start={introStarted} />

      <div
        className="
          relative z-10 mx-auto flex w-full max-w-[1100px]
          flex-col items-center text-center
          gap-4 px-2
          sm:gap-5 sm:px-4
          md:gap-6
        "
      >
        <div
          dir="ltr"
          className="
            hero-fade flex items-center gap-3 opacity-0
            sm:gap-4 md:gap-7
          "
        >
          <span className="
            h-px w-8 bg-linear-to-r from-transparent
            to-[var(--color-primary)]
            shadow-[0_0_10px_var(--color-primary)]
            [html[data-theme='light']_&]:shadow-none
            sm:w-12 md:w-56
          " />

          <span className="relative">
            <span className="
              hero-brand-glow pointer-events-none absolute
              -inset-x-5 -inset-y-2 rounded-full
              bg-[var(--color-primary)] opacity-20 blur-2xl
              [html[data-theme='light']_&]:hidden
            " />

            <span className="
              hero-brand-text relative block
              bg-[linear-gradient(110deg,var(--color-primary)_0%,var(--color-primary)_40%,#FFD4C2_50%,var(--color-primary)_60%,var(--color-primary)_100%)]
              bg-[length:250%_100%] bg-clip-text
              pl-[0.4em] font-michroma
              text-lg tracking-[0.35em]
              text-transparent drop-shadow-[0_0_14px_rgba(255,117,71,0.28)]
              [html[data-theme='light']_&]:drop-shadow-none
              sm:text-xl md:text-4xl
            ">
              SIRYX
            </span>
          </span>

          <span className="
            h-px w-8 bg-linear-to-l from-transparent
            to-[var(--color-primary)]
            shadow-[0_0_10px_var(--color-primary)]
            [html[data-theme='light']_&]:shadow-none
            sm:w-12 md:w-56
          " />
        </div>

        <div className="hero-stage relative w-full">
          <svg
            viewBox="0 0 24 30"
            className="
              hero-drop pointer-events-none absolute
              left-1/2 top-1/2 h-8 w-6
              text-[var(--color-primary)] opacity-0
              drop-shadow-[0_0_10px_var(--color-primary)]
            "
          >
            <path
              d="M12 1C12 1 3 13 3 20a9 9 0 0 0 18 0C21 13 12 1 12 1Z"
              fill="currentColor"
            />
          </svg>

          <span className="
            hero-flash pointer-events-none absolute
            left-1/2 top-1/2 h-24
            w-[min(30rem,85vw)] rounded-[50%]
            bg-[radial-gradient(closest-side,var(--color-primary),transparent)]
            opacity-0
          " />

          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="
                hero-ripple pointer-events-none absolute
                left-1/2 top-1/2 aspect-[5/1]
                w-[min(34rem,92vw)] rounded-[50%]
                border border-[var(--color-primary)] opacity-0
                shadow-[0_0_18px_color-mix(in_srgb,var(--color-primary)_45%,transparent)]
              "
            />
          ))}

          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="
                hero-splash pointer-events-none absolute
                left-1/2 top-1/2 size-1.5 rounded-full
                bg-[var(--color-primary)] opacity-0
                shadow-[0_0_8px_var(--color-primary)]
              "
            />
          ))}

          <h1
            className="
              mx-auto w-full max-w-[1000px]
              font-[family-name:Lalezar]
              text-balance text-center
            "
          >
            {LINES.map((line, li) => (
              <span
                key={li}
                className={"block " + line.size}
              >
                {line.text.split(" ").map((word, i) => (
                  <Fragment key={i}>
                    <span
                      className={
                        "hero-word inline-block opacity-0 " +
                        (word === ACCENT ? ACCENT_TEXT : SILVER)
                      }
                    >
                      {word}
                    </span>{" "}
                  </Fragment>
                ))}
              </span>
            ))}
          </h1>
        </div>

        <span className="
          hero-line relative block h-px
          w-[min(18rem,65vw)]
          bg-linear-to-r from-transparent
          via-[var(--color-primary)] to-transparent
          opacity-0
          after:absolute after:inset-x-[20%]
          after:-top-[2px] after:h-[5px]
          after:bg-[var(--color-primary)]
          after:opacity-60 after:blur-[6px]
          after:content-['']
          sm:w-[min(22rem,75vw)]
          md:w-[min(26rem,80vw)]
        " />

        <p className="
          hero-fade max-w-[min(92vw,32rem)]
          max-sm:mx-12 mt-4 text-center
          text-[var(--color-muted)]
          text-sm leading-7 text-white/85
          [html[data-theme='light']_&]:text-[var(--color-muted)]
          opacity-0
          sm:text-base sm:leading-8
          md:text-lg
         
        ">
          {SUBTITLE}
        </p>

        <div className="
          hero-fade flex flex-col-reverse items-center
          gap-3 opacity-0
          sm:flex-row sm:gap-6
          md:gap-8
        ">
          <div className="flex my-4 gap-4 sm:flex-row sm:gap-6 md:gap-8">
          <Link
            href="/about"
            className="
              group flex items-center gap-2
              text-xs text-[var(--color-text)]
              transition-colors hover:text-[var(--color-primary)]
              sm:gap-3 sm:text-sm
            "
          >
            <span>آشنایی با ما</span>

            <span className="
              grid size-10 place-items-center
              rounded-full border border-[var(--color-border)]
              bg-[var(--color-secondary)]/60
              transition
              group-hover:border-[var(--color-primary)]
              group-hover:shadow-[0_0_20px_var(--color-glow)]
              sm:size-12
            ">
              <svg
                viewBox="0 0 24 24"
                className="size-3.5 sm:size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
            <LavaLink />
          </div>
        </div>
      </div>
    </section>
  );
}
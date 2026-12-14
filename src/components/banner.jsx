"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const ICON_PATHS = {
  send: "M22 2 11 13M22 2 15 22l-4-9-9-4 20-7Z",
};

function DefaultScene() {
  const id = useId().replace(/:/g, "");
  const stars = [[90,40],[210,70],[330,30],[470,90],[590,36],[700,80],[820,28],[930,66],[1040,40],[1130,84],[150,120],[760,130],[980,120],[400,50]];
  return (
    <svg viewBox="0 0 1200 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full"
      style={{"--m0":"color-mix(in srgb,var(--color-primary) 8%,black)","--m1":"color-mix(in srgb,var(--color-primary) 16%,black)","--m2":"color-mix(in srgb,var(--color-primary) 28%,black)","--m3":"color-mix(in srgb,var(--color-primary) 44%,black)"}}>
      <defs>
        <linearGradient id={id+"s"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{stopColor:"var(--m0)"}}/><stop offset="1" style={{stopColor:"var(--m2)"}}/></linearGradient>
        <radialGradient id={id+"m"}><stop offset="0" style={{stopColor:"var(--color-primary)",stopOpacity:.5}}/><stop offset="1" style={{stopColor:"var(--color-primary)",stopOpacity:0}}/></radialGradient>
        <linearGradient id={id+"f"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{stopColor:"var(--m1)",stopOpacity:0}}/><stop offset="1" style={{stopColor:"var(--m1)",stopOpacity:.9}}/></linearGradient>
      </defs>
      <rect x="-60" y="-20" width="1320" height="360" fill={`url(#${id}s)`}/>
      <ellipse cx="560" cy="120" rx="420" ry="190" fill={`url(#${id}m)`}/>
      {stars.map(([x,y],i)=><circle key={i} className="banner-star" cx={x} cy={y} r={i%3===0?1.8:1.2} style={{fill:"var(--color-on-primary)",opacity:0.7}}/>)}
      <g data-depth="8"><g transform="translate(-24 -13) scale(1.04)"><path d="M0 230L110 170 190 210 300 120 410 214 480 180 600 230V320H0z" style={{fill:"var(--m3)"}} opacity=".7"/></g></g>
      <g data-depth="14"><g transform="translate(-24 -13) scale(1.04)"><path d="M380 240L520 150 610 200 720 110 840 206 930 160 1060 220 1200 170V320H380z" style={{fill:"var(--m3)"}} opacity=".8"/></g></g>
      <g data-depth="20"><g transform="translate(-24 -13) scale(1.04)"><path d="M0 270L130 214 250 262 380 190 500 270 640 220 780 276 920 214 1060 268 1200 226V320H0z" style={{fill:"var(--m2)"}}/></g></g>
      <g data-depth="26"><g transform="translate(-24 -13) scale(1.04)"><path d="M0 300L180 262 360 296 560 252 760 298 980 258 1200 296V320H0z" style={{fill:"var(--m0)"}}/></g></g>
      <rect y="230" width="1200" height="90" fill={`url(#${id}f)`}/>
    </svg>
  );
}

function DefaultMagnetic({ children, className = "" }) {
  return <span className={`inline-flex ${className}`}>{children}</span>;
}

function DefaultLogo({ onDark = false }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className="inline-flex items-center gap-3">
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-9 flex-none">
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{stopColor:"color-mix(in srgb,var(--color-primary) 55%,white)"}}/><stop offset="1" style={{stopColor:"var(--color-primary)"}}/></linearGradient></defs>
        <path d="M33 8H15L9 14.5 15 20h11l6 5.5-6 5.5H7" fill="none" stroke={`url(#${id})`} strokeWidth="6" strokeLinejoin="miter"/>
      </svg>
      <span className={`text-[19px] font-bold tracking-[0.3em] ${onDark?"text-white":"text-[var(--color-text)]"}`}>SIRYX</span>
    </span>
  );
}

function DefaultIcon({ name, className = "size-5" }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} flex-none fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]`}><path d={ICON_PATHS[name] || ICON_PATHS.send}/></svg>;
}

export default function Contact({
  href = "/contact",
  logo,
  scene: MountainScene = DefaultScene,
  Magnetic = DefaultMagnetic,
  Logo = DefaultLogo,
  Icon = DefaultIcon,
  container: CONTAINER = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8",
  spot: SPOT = "",
  focus: FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]",
}) {
  const sceneRef = useRef(null);

  useEffect(() => {
    const box = sceneRef.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!media.matches) return;
    const layers = Array.from(box.querySelectorAll("[data-depth]"));
    const stars = Array.from(box.querySelectorAll(".banner-star"));
    if (!layers.length) return;

    const starTweens = stars.map((star) => gsap.to(star, {
      opacity: gsap.utils.random(0.15, 0.4),
      duration: gsap.utils.random(1.6, 3.4),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: gsap.utils.random(0, 2),
    }));

    const move = (event) => {
      const rect = box.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth);
        gsap.to(layer, { x: -nx * depth, y: -ny * depth * 0.6, duration: 1, ease: "power3.out", overwrite: "auto" });
      });
    };
    const leave = () => gsap.to(layers, { x: 0, y: 0, duration: 1.2, ease: "power3.out", overwrite: "auto" });
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    return () => {
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
      gsap.killTweensOf([...layers, ...stars]);
      starTweens.forEach((tween) => tween.kill());
      gsap.set(layers, { clearProps: "transform" });
    };
  }, []);

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-12 lg:py-16">
      <div className={CONTAINER}>
        <div ref={sceneRef} data-reveal data-spot className={`${SPOT} relative isolate overflow-hidden rounded-[32px] border border-[color-mix(in_srgb,var(--color-primary)_45%,transparent)]`}>
          <div aria-hidden="true" className="absolute inset-0 -z-10"><MountainScene /></div>
          <div dir="ltr" className="grid items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[auto_1fr_auto] lg:gap-10 lg:py-16">
            <div className="flex flex-col items-center text-white lg:items-start">
              {logo ?? <Logo onDark />}
              <p className="mt-1 text-[13px] tracking-wide text-white/70 lg:ps-12">Build Better Together</p>
            </div>
            <div dir="rtl" className="text-center">
              <h2 id="contact-title" className="text-[clamp(21px,2.6vw,30px)] font-extrabold leading-[1.5] text-white">برای همکاری یا پروژه‌ی جدید با ما در ارتباط باشید</h2>
              <p className="mt-2 text-[15px] text-white/75">اگر ایده‌ای برای ساخت یا بهتر کردن یک محصول دیجیتال دارید، خوشحال می‌شویم درباره‌اش صحبت کنیم.</p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Magnetic strength={0.45} radius={110} className="w-full sm:w-auto">
                <Link href={href} className={`group ${FOCUS} inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-8 text-[15px] font-bold text-white ring-1 ring-white/30 shadow-[0_0_0_6px_var(--color-glow),0_14px_44px_-10px_var(--color-primary)] transition-[filter] duration-300 hover:brightness-110 sm:w-auto`}>
                  <span data-magnet-inner className="inline-flex items-center gap-3">تماس با ما<Icon name="send" className="size-5 -scale-x-100 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"/></span>
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

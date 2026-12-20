"use client";

   
                                
  
                                                                                 
                                                                              
                                                                                   
                                                                              
                            
  
                                              
                                                        
                                           
  
                                                                     
                                                                                      
  

                                                                                 
                                                                                        
                                                                           
                                                                                   
  
                                                                                                       
                                                                                                 
  
                                                       
                                                                                         
                                                                                          
                                                         
                                                                                          
                                                                           
  
         
                                                                                               
                                    
                                                                         
                                                                                         
                                                         
   

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

                                                                                 
                                                    
const S_PATH = "M33 8H15L9 14.5 15 20h11l6 5.5-6 5.5H7";
const CUT_1 = 17;                           
const CUT_2 = 28;                            
const RING_R = 150;
const ORBIT = { rx: 214, ry: 62, tilt: -13 };                                      
const PURPLE = "#7C5CFF";
const BG = "#080810";
const TEXT = "#F5F6FC";
const MUTED = "#969CB0";
const FONT = "var(--font-michroma, 'Michroma', var(--font-vazirmatn, ui-sans-serif), system-ui, sans-serif)";

                                                                     
const STARS = (() => {
  let x = 11;
  const r = () => (x = (x * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 46 }, () => ({
    l: (r() * 100).toFixed(2),
    t: (r() * 90).toFixed(2),
    size: r() < 0.12 ? 3 : r() < 0.35 ? 2 : 1.4,
    o: (0.22 + r() * 0.5).toFixed(2),
    layer: r() < 0.5 ? 0 : 1,
  }));
})();
const OVERLAP = 0.5;                                                    

const INTRO = {
  middle: { from: { y: 9 }, at: 0.15 },
  top: { from: { x: 20 }, at: 0.55 },
  bottom: { from: { x: -20 }, at: 0.85 },
};

export default function SiryxLoader({
  storageKey = "siryx:loaded",
  completeEvent = "siryx:loader-complete",
  waitFor = [],
  maxWait = 10000,
  onComplete,
}) {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef(null);
  const topRef = useRef(null);
  const midRef = useRef(null);
  const guideRef = useRef(null);
  const botRef = useRef(null);
  const wordRef = useRef(null);
  const barWrapRef = useRef(null);
  const fillRef = useRef(null);
  const ringRef = useRef(null);
  const orbitRef = useRef(null);
  const glowRef = useRef(null);
  const logoRef = useRef(null);
  const starsARef = useRef(null);
  const starsBRef = useRef(null);
  const barRef = useRef(null);
  const barDotRef = useRef(null);
  const pctRef = useRef(null);
  const ambientRef = useRef(null);
  const hostRef = useRef(null);
  const anchorRef = useRef(null);
  const flashRef = useRef(null);
  const [done, setDone] = useState(false);

                                                                   
  const latest = useRef({ waitFor, onComplete, completeEvent, storageKey, maxWait });

  useIsoLayoutEffect(() => {
    latest.current = { waitFor, onComplete, completeEvent, storageKey, maxWait };
  });

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cfg = latest.current;

    let skipped = false;
    try {
      skipped = !!cfg.storageKey && !!window.sessionStorage.getItem(cfg.storageKey);
    } catch {}

    const finish = () => {
      document.documentElement.setAttribute("data-loader", "done");
      window.dispatchEvent(new CustomEvent(cfg.completeEvent));
      cfg.onComplete?.();
    };

    if (skipped) {
      setDone(true);
                                                                   
      const t = setTimeout(finish, 0);
      return () => clearTimeout(t);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";                                  
    html.setAttribute("data-loader", "active");

                                                     

    let fontsReady = !document.fonts;
    const extra = { total: 0, settled: 0 };
    let introDone = false;
    let exiting = false;
    let timedOut = false;
    let target = 0;
    let tlRef = null;
    let intro = null;                                          
    let cancelled = false;
    let fellBack = false;

    gsap.set(fillRef.current, { scaleX: 0 });
    gsap.set(barDotRef.current, { x: 0 });
    const quick = { duration: 0.5, ease: "power2.out" };
    const qBar = gsap.quickTo(fillRef.current, "scaleX", quick);
    const qDot = gsap.quickTo(barDotRef.current, "x", quick);
                                                                         
    const setBar = (v) => {
      qBar(v);
      qDot(v * (barRef.current?.offsetWidth || 0));
      if (pctRef.current) pctRef.current.textContent = `${Math.round(v * 100)}%`;
    };

    const measure = () => {
      const state = document.readyState;
      const imgs = Array.from(document.images).filter((img) => img.loading !== "lazy");
      const imgRatio = imgs.length ? imgs.filter((img) => img.complete).length / imgs.length : 1;
      const extraRatio = extra.total ? extra.settled / extra.total : 1;
      const progress =
        0.15 * (state !== "loading" ? 1 : 0) +
        0.2 * (fontsReady ? 1 : 0) +
        0.3 * imgRatio +
        0.25 * (state === "complete" ? 1 : 0) +
        0.1 * extraRatio;
      const ready = state === "complete" && fontsReady && imgRatio === 1 && extraRatio === 1;
      return { progress, ready };
    };

    const exit = () => {
      if (exiting) return;
      exiting = true;
      try {
        if (cfg.storageKey) window.sessionStorage.setItem(cfg.storageKey, "1");
      } catch {}
      setBar(1);
      const tl = gsap.timeline({
        onComplete: () => {
          html.style.overflow = prevOverflow;
          setDone(true);
        },
      });
      if (intro) {
                                                                                  
                                                                        
        const diveAt = 0.35;
        tl.to([wordRef.current, barWrapRef.current], { autoAlpha: 0, y: 6, duration: 0.4, ease: "power2.in" }, diveAt)
          .add(intro.dive(), diveAt)
          .to(flashRef.current, { opacity: 1, duration: 0.5, ease: "power2.in" }, diveAt + 0.7)
          .call(() => {
            intro?.dispose();                                                 
            intro = null;
            gsap.set(hostRef.current, { display: "none" });
            gsap.set(root, { backgroundColor: "transparent" });
            html.style.overflow = prevOverflow;
            finish();
          })
          .to(flashRef.current, { opacity: 0, duration: 1.0, ease: "power2.out" });
        tlRef = tl;
        return;
      }
      tl.to({}, { duration: reduce ? 0.4 : 0.45 })                                                
        .call(() => {
          html.style.overflow = prevOverflow;
          finish();
        })
        .to(root, { opacity: 0, duration: reduce ? 0.2 : 0.65, ease: "power2.inOut" });
      tlRef = tl;
    };

    const update = () => {
      if (exiting) return;
      const { progress, ready } = measure();
                                                                      
      target = Math.max(target, ready ? 1 : Math.min(progress, 0.97));
      setBar(target);
      root.setAttribute("aria-valuenow", String(Math.round(target * 100)));
      if ((ready || timedOut) && introDone) exit();
    };

    const onFontsReady = () => {
      fontsReady = true;
      update();
    };
    if (document.fonts?.ready) document.fonts.ready.then(onFontsReady, onFontsReady);

    (cfg.waitFor || []).forEach((promise) => {
      extra.total += 1;
      const settle = () => {
        extra.settled += 1;
        update();
      };
      Promise.resolve(promise).then(settle, settle);
    });

    document.addEventListener("readystatechange", update);
    window.addEventListener("load", update);
                                                                                       
    document.addEventListener("load", update, true);
    document.addEventListener("error", update, true);

    const timeout = setTimeout(() => {
      timedOut = true;
      update();
    }, cfg.maxWait);

                                                 

    const ctx = gsap.context(() => {}, root);
    const play2D = () => ctx.add(() => {
      const pieces = [
        [midRef.current, INTRO.middle],
        [topRef.current, INTRO.top],
        [botRef.current, INTRO.bottom],
      ];

      if (reduce) {
        gsap.set([...pieces.map(([el]) => el), wordRef.current, barWrapRef.current, ringRef.current, glowRef.current, ambientRef.current], { autoAlpha: 1 });
        introDone = true;
        update();
        return;
      }

      const tl = gsap.timeline({
        delay: 0.15,
        defaults: {},
        onComplete: () => {
          introDone = true;
          update();
        },
      });
                                                                                     
      tl.fromTo(ambientRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: "power1.out" }, 0);
      tl.fromTo(ringRef.current, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1.1, ease: "power2.out" }, 0);
      tl.fromTo(glowRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, ease: "power1.out" }, 0.3);
      tl.fromTo(logoRef.current, { scale: 0.9 }, { scale: 1, duration: 1.5, ease: "power2.out" }, 0.1);
      tl.set(guideRef.current, { autoAlpha: 1 }, 0);
      tl.fromTo("[data-guide]", { opacity: 0, scaleX: 0.2, scaleY: 0.2 }, { opacity: 0.45, scaleX: 1, scaleY: 1, duration: 0.7, stagger: 0.04, ease: "power2.out" }, 0);
      tl.to(guideRef.current, { opacity: 0, duration: 0.6, ease: "power1.inOut" }, 1.55);
      pieces.forEach(([el, { from, at }]) => {
        tl.fromTo(el, { autoAlpha: 0, ...from }, { autoAlpha: 1, x: 0, y: 0, duration: 0.9, ease: "power3.out" }, at);
      });
                                                               
      tl.fromTo(
        [topRef.current.parentNode],
        { y: 0 },
        { y: -2, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1 },
        1.65,
      );
      tl.fromTo(wordRef.current, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 1.75);
      tl.fromTo(barWrapRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 2.0);
      tl.timeScale(1.3);                             

                                                                                                      
      const orbit = { a: -1.1 };
      const moveParticle = () => {
        orbitRef.current?.setAttribute(
          "transform",
          `translate(${(200 + ORBIT.rx * Math.cos(orbit.a)).toFixed(2)} ${(200 + ORBIT.ry * Math.sin(orbit.a)).toFixed(2)})`,
        );
      };
      moveParticle();
      gsap.to(orbit, { a: -1.1 + Math.PI * 2, duration: 10, ease: "none", repeat: -1, onUpdate: moveParticle });
      gsap.to(starsARef.current, { x: -7, y: 4, duration: 16, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(starsBRef.current, { x: 5, y: -3, duration: 21, ease: "sine.inOut", yoyo: true, repeat: -1 });
    });

                                                                    

    const fallback2D = () => {
      if (fellBack || cancelled || exiting) return;
      fellBack = true;
      try {
        intro?.dispose();
      } catch {}
      intro = null;
      if (hostRef.current) hostRef.current.style.display = "none";
      play2D();
    };
    const brandIn = () =>
      ctx.add(() => {
        gsap.fromTo(wordRef.current, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" });
        gsap.fromTo(barWrapRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay: 0.25, ease: "power2.out" });
      });

    let guard = null;
    if (reduce) {
      play2D();
    } else {
                                                                                      
      guard = setTimeout(() => {
        if (!intro) fallback2D();
      }, 4000);
      import("./siryxIntro3d")
        .then(({ createIntro3D }) => {
          if (cancelled || fellBack) return;
          intro = createIntro3D({
            host: hostRef.current,
            anchor: anchorRef.current,
            onBrand: brandIn,
            onSequenceDone: () => {
              introDone = true;
              update();
            },
            onFail: fallback2D,
          });
        })
        .catch(fallback2D);
    }

    update();

    return () => {
      cancelled = true;
      clearTimeout(guard);
      intro?.dispose();
      clearTimeout(timeout);
      document.removeEventListener("readystatechange", update);
      window.removeEventListener("load", update);
      document.removeEventListener("load", update, true);
      document.removeEventListener("error", update, true);
      tlRef?.kill();
      ctx.revert();
      html.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <>
      <div
        ref={rootRef}
        data-siryx-loader=""
        dir="ltr"
        role="progressbar"
        aria-label="در حال بارگذاری SIRYX"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        suppressHydrationWarning
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
        style={{ background: BG }}
      >
                                                      
        <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />

                                                                                                              
        <div ref={ambientRef} aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ opacity: 0, visibility: "hidden" }}>
          <div
            className="absolute inset-0"
            style={{
              background: [
                `radial-gradient(26% 34% at 10% 52%, ${PURPLE}38, transparent 70%)`,
                `radial-gradient(18% 22% at 24% 40%, ${PURPLE}22, transparent 70%)`,
                `radial-gradient(26% 34% at 90% 52%, ${PURPLE}38, transparent 70%)`,
                `radial-gradient(18% 22% at 77% 36%, ${PURPLE}22, transparent 70%)`,
                `radial-gradient(34% 36% at 50% 38%, ${PURPLE}26, transparent 72%)`,
              ].join(","),
            }}
          />
          <div ref={starsARef} className="absolute inset-0">
            {STARS.filter((st) => st.layer === 0).map((st, i) => (
              <span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${st.l}%`,
                  top: `${st.t}%`,
                  width: st.size,
                  height: st.size,
                  opacity: st.o,
                  background: "#d8d0ff",
                  boxShadow: st.size >= 3 ? `0 0 6px 1px ${PURPLE}` : undefined,
                }}
              />
            ))}
          </div>
          <div ref={starsBRef} className="absolute inset-0">
            {STARS.filter((st) => st.layer === 1).map((st, i) => (
              <span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${st.l}%`,
                  top: `${st.t}%`,
                  width: st.size,
                  height: st.size,
                  opacity: st.o,
                  background: "#d8d0ff",
                  boxShadow: st.size >= 3 ? `0 0 6px 1px ${PURPLE}` : undefined,
                }}
              />
            ))}
          </div>

                        
          {[
            ["left-0", "M0 300V150L46 126L96 150L150 104L214 156L262 140L330 196L410 214L486 262L560 300Z"],
            ["right-0 -scale-x-100", "M0 300V132L52 110L104 146L160 118L228 176L290 166L362 214L450 228L520 300Z"],
          ].map(([pos, d], i) => (
            <svg key={i} viewBox="0 0 560 300" preserveAspectRatio="none" className={`absolute bottom-[11%] h-[22%] w-[34%] sm:h-[34%] sm:w-[40%] ${pos}`}>
              <defs>
                <linearGradient id={`${uid}-m${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1a1245" />
                  <stop offset="1" stopColor={BG} />
                </linearGradient>
              </defs>
              <path d={d} fill={`url(#${uid}-m${i})`} />
                                                                   
              <path d={d.replace("M0 300V", "M0 ").replace(/Z$/, "")} fill="none" stroke={PURPLE} strokeOpacity="0.45" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            </svg>
          ))}

                                             
          <div className="absolute inset-x-0 bottom-0 h-[11%]" style={{ background: `linear-gradient(to bottom, #0d0a24, ${BG})` }} />
          <div
            className="absolute inset-x-0 bottom-0 h-[11%]"
            style={{ background: `radial-gradient(5% 70% at 50% 0%, #cfc4ffcc, transparent 85%), radial-gradient(14% 100% at 50% 0%, ${PURPLE}aa, transparent 80%), radial-gradient(46% 70% at 50% 0%, ${PURPLE}40, transparent 80%)` }}
          />
          <div
            className="absolute inset-x-[6%] bottom-[11%] h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${PURPLE}aa 25%, #cfc4ff 50%, ${PURPLE}aa 75%, transparent)`, boxShadow: `0 0 14px 2px ${PURPLE}66` }}
          />
        </div>

        <div ref={anchorRef} className="relative size-[clamp(280px,34vw,400px)]">
                              
          <div
            ref={glowRef}
            aria-hidden="true"
            className="absolute inset-[18%] rounded-full"
            style={{ background: `radial-gradient(closest-side, ${PURPLE}66, ${PURPLE}1a 60%, transparent)`, opacity: 0, visibility: "hidden" }}
          />

          <svg ref={ringRef} viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 size-full overflow-visible" style={{ opacity: 0, visibility: "hidden" }}>
            <defs>
              <linearGradient id={`${uid}-ring`} x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0" stopColor={PURPLE} stopOpacity="0.55" />
                <stop offset="0.55" stopColor="#a995ff" />
                <stop offset="1" stopColor="#d9d0ff" />
              </linearGradient>
              <radialGradient id={`${uid}-inner`} cx="0.5" cy="0.5" r="0.5">
                <stop offset="0.7" stopColor={PURPLE} stopOpacity="0" />
                <stop offset="1" stopColor={PURPLE} stopOpacity="0.22" />
              </radialGradient>
            </defs>
                                          
            <circle cx="200" cy="200" r="198" fill="none" stroke={PURPLE} strokeWidth="1" opacity="0.13" />
            <circle cx="200" cy="200" r="176" fill="none" stroke={PURPLE} strokeWidth="1" opacity="0.1" />
            <ellipse cx="200" cy="200" rx={ORBIT.rx} ry={ORBIT.ry} fill="none" stroke="#a995ff" strokeWidth="1" opacity="0.5" transform={`rotate(${ORBIT.tilt} 200 200)`} />
                                                
            <circle cx="200" cy="200" r={RING_R} fill={`url(#${uid}-inner)`} />
            <circle cx="200" cy="200" r={RING_R} fill="none" stroke={PURPLE} strokeWidth="18" opacity="0.07" />
            <circle cx="200" cy="200" r={RING_R} fill="none" stroke={PURPLE} strokeWidth="9" opacity="0.16" />
            <circle cx="200" cy="200" r={RING_R} fill="none" stroke={`url(#${uid}-ring)`} strokeWidth="2.2" />
                                        
            <g transform={`rotate(${ORBIT.tilt} 200 200)`}>
              <g ref={orbitRef}>
                <circle r="15" fill={PURPLE} opacity="0.2" />
                <circle r="8" fill={PURPLE} opacity="0.38" />
                <circle r="4" fill="#f1eeff" />
              </g>
            </g>
          </svg>

          <svg ref={logoRef} viewBox="0 0 40 40" aria-hidden="true" className="absolute inset-0 m-auto size-[44%] overflow-visible">
            <defs>
                                                                                               
              <linearGradient id={`${uid}-s`} gradientUnits="userSpaceOnUse" x1="8" y1="6" x2="32" y2="33">
                <stop offset="0" stopColor="#d6ccff" />
                <stop offset="0.34" stopColor="#a48bff" />
                <stop offset="0.34" stopColor="#8f72ff" />
                <stop offset="0.68" stopColor="#7556f4" />
                <stop offset="0.68" stopColor="#6444e6" />
                <stop offset="1" stopColor="#4c33bd" />
              </linearGradient>
              <clipPath id={`${uid}-t`}>
                <rect x="-10" y="-10" width="60" height={CUT_1 + 10 + OVERLAP} />
              </clipPath>
              <clipPath id={`${uid}-m`}>
                <rect x="-10" y={CUT_1 - OVERLAP} width="60" height={CUT_2 - CUT_1 + OVERLAP * 2} />
              </clipPath>
              <clipPath id={`${uid}-b`}>
                <rect x="-10" y={CUT_2 - OVERLAP} width="60" height={50 - CUT_2 + OVERLAP} />
              </clipPath>
            </defs>
                                                                           
            <g ref={guideRef} aria-hidden="true" style={{ opacity: 0, visibility: "hidden" }}>
              {[5, CUT_1, CUT_2, 34].map((y) => (
                <path key={`h${y}`} data-guide d={`M-8 ${y}H48`} strokeWidth="0.2" stroke={PURPLE} style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }} />
              ))}
              {[6, 20.5, 35].map((x) => (
                <path key={`v${x}`} data-guide d={`M${x} -8V48`} strokeWidth="0.2" stroke={PURPLE} style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }} />
              ))}
            </g>
            {[
              [midRef, "m"],
              [topRef, "t"],
              [botRef, "b"],
            ].map(([ref, key]) => (
              <g key={key} ref={ref} clipPath={`url(#${uid}-${key})`} style={{ opacity: 0, visibility: "hidden" }}>
                <path d={S_PATH} fill="none" strokeWidth="6.6" strokeLinejoin="miter" stroke={`url(#${uid}-s)`} />
              </g>
            ))}
          </svg>
        </div>

        <p
          ref={wordRef}
          className="relative mt-9 ps-[0.62em] text-[clamp(22px,2.6vw,32px)] leading-none font-normal tracking-[0.62em] select-none"
          style={{ opacity: 0, visibility: "hidden", fontFamily: FONT, color: "#e4defc", textShadow: `0 0 18px ${PURPLE}66` }}
        >
          SIRYX
        </p>

        <div ref={barWrapRef} aria-hidden="true" className="relative mt-9 flex w-[min(380px,74vw)] flex-col items-center" style={{ opacity: 0, visibility: "hidden" }}>
          <div ref={barRef} className="relative h-[4px] w-full rounded-full" style={{ background: "#171433", boxShadow: "inset 0 0 0 1px #2A314566" }}>
            <div
              ref={fillRef}
              className="h-full w-full origin-left rounded-full"
              style={{ transform: "scaleX(0)", background: `linear-gradient(90deg, ${PURPLE}, #c7b9ff)`, boxShadow: `0 0 10px ${PURPLE}aa` }}
            />
            <span
              ref={barDotRef}
              className="absolute top-1/2 left-0 -mt-[6px] -ml-[6px] size-[12px] rounded-full"
              style={{ background: "#f1eeff", boxShadow: `0 0 0 4px ${PURPLE}40, 0 0 16px 4px ${PURPLE}` }}
            />
          </div>
          <p className="mt-5 text-[11px] leading-none tracking-[0.42em] select-none" style={{ color: MUTED }}>
            LOADING <span ref={pctRef} className="tabular-nums">0%</span>
          </p>
        </div>

                                                                                                       
        <div
          ref={flashRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ opacity: 0, background: `radial-gradient(circle at 50% 42%, #efeaff 0%, #b5a2ff 22%, ${PURPLE} 55%, #3b2796 100%)` }}
        />
      </div>

                                                                                                    
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(${JSON.stringify(storageKey)}&&sessionStorage.getItem(${JSON.stringify(storageKey)})){var l=document.querySelector("[data-siryx-loader]");if(l)l.style.display="none"}}catch(e){}`,
        }}
      />
      <noscript>
        <style>{"[data-siryx-loader]{display:none!important}"}</style>
      </noscript>
    </>
  );
}
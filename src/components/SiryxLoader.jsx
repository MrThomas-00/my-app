"use client";

/**
 * SiryxLoader: Ù…Ø¹Ø±ÙÛŒ Ø³ÛŒÙ†Ù…Ø§ÛŒÛŒ Ù†Ø´Ø§Ù† SIRYX Ù‡Ù†Ú¯Ø§Ù… Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ
 *
 * Ø­Ø§Ù„Øª Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ (Ù¾ÛŒØ´â€ŒÙØ±Ø¶): siryxIntro3d.js Ø¨Ø§ Three.js (import Ù¾ÙˆÛŒØ§ Ùˆ Ø¨Ø¹Ø¯ Ø§Ø² Ù¾Ø§ÛŒØ§Ù† Ú©Ø§Ù…Ù„Ø§Ù‹ dispose).
 *   Û±) Ù†Ø´Ø§Ù† S Ø§Ø² ØªØ§Ø±ÛŒÚ©ÛŒ Ø±ÙˆØ´Ù† Ù…ÛŒâ€ŒØ´ÙˆØ¯  Û²) Ù‚Ø·Ø¹Ù‡â€ŒÙ‡Ø§ÛŒØ´ Ø´ÙØ§Ù Ùˆ Ù…Ø­Ùˆ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯
 *   Û³) Ø­Ø±ÙˆÙ SIRYX Ø§Ø² Ø¯Ø§Ø®Ù„ Ù‡Ù…Ø§Ù† Ø´Ú©Ù„ Ø¨ÛŒØ±ÙˆÙ† Ù…ÛŒâ€ŒØ¢ÛŒÙ†Ø¯ Ùˆ Ø¨Ø§Ø² Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯
 *   Û´) ÙÙ‚Ø· ÙˆØ±Ø¯Ù…Ø§Ø±Ú© ÙˆØ³Ø· ØµÙØ­Ù‡ Ù…ÛŒâ€ŒÙ…Ø§Ù†Ø¯ØŒ Ø¨Ø¹Ø¯ Ø¢Ø±Ø§Ù… Ø¨Ù‡ Ø³Ø§ÛŒØª Ù…ÛŒâ€ŒØ±ÙˆØ¯.
 * Ø§Ú¯Ø± WebGL Ù†Ø¨Ø§Ø´Ø¯ ÛŒØ§ Ù…Ø§Ú˜ÙˆÙ„ Ø¯ÛŒØ± Ø¨Ø±Ø³Ø¯ØŒ Ù‡Ù…ÛŒÙ† ØªØ±ØªÛŒØ¨ Ø¨Ø§ SVG Ø§Ø¬Ø±Ø§ Ù…ÛŒâ€ŒØ´ÙˆØ¯. Ø¨Ø§
 * prefers-reduced-motion ÙÙ‚Ø· Ù…Ø­Ùˆ Ùˆ Ø¸Ø§Ù‡Ø± Ø´Ø¯Ù† Ø³Ø§Ø¯Ù‡ØŒ Ø¨Ø¯ÙˆÙ† Ø­Ø±Ú©Øª.
 *
 * Ù†ÙˆØ§Ø± Ù¾Ø§ÛŒÛŒÙ†ØŒ Ù¾ÛŒØ´Ø±ÙØª ÙˆØ§Ù‚Ø¹ÛŒ Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ Ø§Ø³Øª (DOMØŒ ÙÙˆÙ†Øªâ€ŒÙ‡Ø§ØŒ ØªØµØ§ÙˆÛŒØ± Ø¨Ø§Ù„Ø§ÛŒ ØµÙØ­Ù‡ØŒ load Ùˆ waitFor)
 * Ùˆ Ø§Ø² Ø®ÙˆØ¯ Ù…Ø¹Ø±ÙÛŒ Ø¬Ù„Ùˆ Ù†Ù…ÛŒâ€ŒØ²Ù†Ø¯. Ù¾ÛŒØ´ Ø§Ø² ØµØ­Ù†Ù‡â€ŒÛŒ Ù¾Ø§ÛŒØ§Ù†ÛŒ Ú©Ù†Ø§Ø± Ù…ÛŒâ€ŒØ±ÙˆØ¯Ø› ÙÙ‚Ø· Ø§Ú¯Ø± ØµÙØ­Ù‡
 * Ù‡Ù†ÙˆØ² Ø¢Ù…Ø§Ø¯Ù‡ Ù†Ø´Ø¯Ù‡ Ø¨Ø§Ø´Ø¯ Ø¨Ø±Ù…ÛŒâ€ŒÚ¯Ø±Ø¯Ø¯.
 *
 * Ø§Ø³ØªÙØ§Ø¯Ù‡ (app/layout.jsØŒ Ø§ÙˆÙ„ÛŒÙ† ÙØ±Ø²Ù†Ø¯ body):
 *   import SiryxLoader from "@/components/SiryxLoader";
 *   <body><SiryxLoader />{children}</body>
 *
 * ÙØ§ÛŒÙ„â€ŒÙ‡Ø§ÛŒ Ú©Ù†Ø§Ø± Ù‡Ù…: SiryxLoader.jsxØŒ siryxIntro3d.jsØŒ siryxMark.js
 * ÙˆØ§Ø¨Ø³ØªÚ¯ÛŒ: gsap Ùˆ three.
 *
 * Ø±ÙˆÛŒØ¯Ø§Ø¯Ù‡Ø§:
 *   - Ø±ÙˆÛŒØ¯Ø§Ø¯ `completeEvent` (Ù¾ÛŒØ´â€ŒÙØ±Ø¶ "siryx:loader-complete") Ø±ÙˆÛŒ windowØŒ Ù„Ø­Ø¸Ù‡â€ŒØ§ÛŒ Ú©Ù‡
 *     Ù…Ø­Ùˆ Ø´Ø¯Ù† Ù„ÙˆØ¯Ø± Ø´Ø±ÙˆØ¹ Ù…ÛŒâ€ŒØ´ÙˆØ¯.
 *   - <html data-loader="done">.
 *   - Ø§Ú¯Ø± Ø¯Ø± Ù‡Ù…ÛŒÙ† Ù†Ø´Ø³Øª Ø¯ÛŒØ¯Ù‡ Ø´Ø¯Ù‡ Ø¨Ø§Ø´Ø¯ (sessionStorage[storageKey]) Ù„ÙˆØ¯Ø± Ù†Ù…Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ù†Ù…ÛŒâ€ŒØ´ÙˆØ¯
 *     Ùˆ Ø±ÙˆÛŒØ¯Ø§Ø¯ Ø¨Ù„Ø§ÙØ§ØµÙ„Ù‡ Ø¨Ø¹Ø¯ Ø§Ø² mount Ø§Ø±Ø³Ø§Ù„ Ù…ÛŒâ€ŒØ´ÙˆØ¯.
 *
 * Props: storageKeyØŒ completeEventØŒ waitFor (Ø¢Ø±Ø§ÛŒÙ‡â€ŒÛŒ Promise)ØŒ maxWait (ms)ØŒ onComplete.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { GROUPS, MARK_BOX, MARK_TEXTURE, WORD, WORD_H, WORD_W } from "./siryxMark";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const DEFAULT_COLORS = { primary: "#FF7547", bg: "#111315", text: "#F4F4F2", soft: "#FFB395" };

export default function SiryxLoader({
  storageKey = "siryx:loaded:graphite-orange",
  completeEvent = "siryx:loader-complete",
  waitFor = [],
  maxWait = 10000,
  onComplete,
}) {
  const rootRef = useRef(null);
  const haloRef = useRef(null);
  const stageRef = useRef(null);
  const anchorRef = useRef(null);
  const markRef = useRef(null);
  const maskRef = useRef(null);
  const wordRef = useRef(null);
  const hostRef = useRef(null);
  const barWrapRef = useRef(null);
  const barRef = useRef(null);
  const fillRef = useRef(null);
  const pctRef = useRef(null);
  const [done, setDone] = useState(false);

  // props Ú©Ù‡ Ø¯Ø± effect Ù„Ø§Ø²Ù…â€ŒØ§Ù†Ø¯ØŒ Ø¨Ø¯ÙˆÙ† Ø§ÛŒÙ†Ú©Ù‡ effect Ø¯ÙˆØ¨Ø§Ø±Ù‡ Ø§Ø¬Ø±Ø§ Ø´ÙˆØ¯


  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cfg = { waitFor, onComplete, completeEvent, storageKey, maxWait };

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
      // ÛŒÚ© tick Ø¨Ø¹Ø¯ ØªØ§ Ø´Ù†ÙˆÙ†Ø¯Ù‡â€ŒÙ‡Ø§ÛŒ Ø¨Ù‚ÛŒÙ‡â€ŒÛŒ Ú©Ø§Ù…Ù¾ÙˆÙ†Ù†Øªâ€ŒÙ‡Ø§ Ø«Ø¨Øª Ø´Ø¯Ù‡ Ø¨Ø§Ø´Ù†Ø¯
      const t = setTimeout(finish, 0);
      return () => clearTimeout(t);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    const css = getComputedStyle(html);
    const themeColors = {
      primary: css.getPropertyValue("--color-primary").trim() || DEFAULT_COLORS.primary,
      bg: css.getPropertyValue("--color-bg").trim() || DEFAULT_COLORS.bg,
      text: css.getPropertyValue("--color-text").trim() || DEFAULT_COLORS.text,
      soft: css.getPropertyValue("--hero-button-icon").trim() || DEFAULT_COLORS.soft,
    };
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden"; // ØµÙØ­Ù‡â€ŒÛŒ Ø²ÛŒØ± Ù„ÙˆØ¯Ø± Ø§Ø³Ú©Ø±ÙˆÙ„ Ù†Ù…ÛŒâ€ŒØ´ÙˆØ¯
    html.setAttribute("data-loader", "active");

    /* ---------- Ù¾ÛŒØ´Ø±ÙØª ÙˆØ§Ù‚Ø¹ÛŒ Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ ---------- */

    let fontsReady = !document.fonts;
    const extra = { total: 0, settled: 0 };
    let introDone = false;
    let exiting = false;
    let timedOut = false;
    let target = 0;
    let tlRef = null;
    let intro = null; // Ù†Ù…ÙˆÙ†Ù‡â€ŒÛŒ ØµØ­Ù†Ù‡â€ŒÛŒ Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ (Ø§Ú¯Ø± ÙØ¹Ø§Ù„ Ø¨Ø§Ø´Ø¯)
    let cancelled = false;
    let fellBack = false;

    gsap.set(fillRef.current, { scaleX: 0 });
    const quick = { duration: 0.5, ease: "power2.out" };
    const qBar = gsap.quickTo(fillRef.current, "scaleX", quick);
    // Ù†ÙˆØ§Ø± Ùˆ Ø¯Ø±ØµØ¯ Ø§Ø² ÛŒÚ© Ø¹Ø¯Ø¯ ØªØºØ°ÛŒÙ‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯. Ø¯Ø± Ø­Ø§Ù„Øª Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ Ø§ÛŒÙ† Ø¹Ø¯Ø¯
    // Ú©Ù…ØªØ±ÛŒÙ†Ù Â«Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ ÙˆØ§Ù‚Ø¹ÛŒÂ» Ùˆ Â«Ù¾ÛŒØ´Ø±ÙØª Ù…Ø¹Ø±ÙÛŒÂ» Ø§Ø³Øª: Ù‡ÛŒÚ†â€ŒÙˆÙ‚Øª Ø§Ø² Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ ÙˆØ§Ù‚Ø¹ÛŒ Ø¬Ù„Ùˆ Ù†Ù…ÛŒâ€ŒØ²Ù†Ø¯
    // Ùˆ Ø§Ø² Ù‡Ù…Ø§Ù† Ø«Ø§Ù†ÛŒÙ‡â€ŒÛŒ Ø§ÙˆÙ„ Ù‡Ù… Ø±ÙˆÛŒ Û±Û°Û°Ùª Ù†Ù…ÛŒâ€ŒÙ…Ø§Ù†Ø¯.
    let painted = -1;
    const setBar = (real) => {
      const v = intro && !exiting ? Math.min(real, intro.progress()) : real;
      if (Math.abs(v - painted) < 0.002) return;
      painted = v;
      qBar(v);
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

    const paint = () => setBar(target);

    // Ø®Ø±ÙˆØ¬ Ø¢Ø±Ø§Ù…: Ø§ÙˆÙ„ Ù…Ø­ØªÙˆØ§ÛŒ Ù„ÙˆØ¯Ø± Ù…Ø­Ùˆ Ù…ÛŒâ€ŒØ´ÙˆØ¯ØŒ Ø¨Ø¹Ø¯ Ø²Ù…ÛŒÙ†Ù‡ Ø¨Ù‡ Ø±Ù†Ú¯ Ø³Ø§ÛŒØª Ù…ÛŒâ€ŒØ±Ø³Ø¯ Ùˆ Ú©Ù†Ø§Ø± Ù…ÛŒâ€ŒØ±ÙˆØ¯ØŒ
    // ØªØ§ Ù‡ÛŒÚ† Ù¾Ø±Ø´ Ø±ÙˆØ´Ù†Ø§ÛŒÛŒâ€ŒØ§ÛŒ (Ø­ØªÛŒ Ø¯Ø± ØªÙ… Ø±ÙˆØ´Ù†) Ø¯ÛŒØ¯Ù‡ Ù†Ø´ÙˆØ¯
    const exit = () => {
      if (exiting) return;
      exiting = true;
      gsap.ticker.remove(paint);
      try {
        if (cfg.storageKey) window.sessionStorage.setItem(cfg.storageKey, "1");
      } catch {}
      setBar(1);
      const bodyBg = getComputedStyle(document.body).backgroundColor;
      const opaque = bodyBg && bodyBg !== "transparent" && !/,\s*0\)$/.test(bodyBg);
      const content = [stageRef.current, hostRef.current, barWrapRef.current, haloRef.current];
      const tl = gsap.timeline({
        delay: reduce ? 0.3 : 0.1,
        onComplete: () => setDone(true),
      });
      tl.to(content, { opacity: 0, duration: reduce ? 0.2 : 0.6, ease: "power2.inOut" })
        .call(() => {
          intro?.dispose(); // Ø­Ù„Ù‚Ù‡â€ŒÛŒ Ø±Ù†Ø¯Ø± Ù…ÛŒâ€ŒØ§ÛŒØ³ØªØ¯ Ùˆ Ù…Ù†Ø§Ø¨Ø¹ GPU Ø¢Ø²Ø§Ø¯ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯
          intro = null;
        })
        .to(root, { backgroundColor: opaque ? bodyBg : themeColors.bg, duration: reduce ? 0.1 : 0.35, ease: "sine.inOut" })
        .call(() => {
          html.style.overflow = prevOverflow;
          finish();
        })
        .to(root, { opacity: 0, duration: reduce ? 0.2 : 0.6, ease: "power2.inOut" });
      tlRef = tl;
    };

    const update = () => {
      if (exiting) return;
      const { progress, ready } = measure();
      // Ù¾ÛŒØ´Ø±ÙØª ÙÙ‚Ø· Ø¬Ù„Ùˆ Ù…ÛŒâ€ŒØ±ÙˆØ¯ Ùˆ ØªØ§ Ù‚Ø¨Ù„ Ø§Ø² Ø¢Ù…Ø§Ø¯Ù‡ Ø´Ø¯Ù† Ú©Ø§Ù…Ù„ Ø¨Ù‡ Û± Ù†Ù…ÛŒâ€ŒØ±Ø³Ø¯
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
    // load/error ØªØµØ§ÙˆÛŒØ± Ø±ÙˆÛŒ document Ø¨Ø§Ù„Ø§ Ù†Ù…ÛŒâ€ŒØ¢ÛŒÙ†Ø¯ ÙˆÙ„ÛŒ Ø¯Ø± Ù…Ø±Ø­Ù„Ù‡â€ŒÛŒ capture Ø¯ÛŒØ¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯
    document.addEventListener("load", update, true);
    document.addEventListener("error", update, true);

    const timeout = setTimeout(() => {
      timedOut = true;
      update();
    }, cfg.maxWait);

    /* ---------- Ø­Ø±Ú©Øªâ€ŒÙ‡Ø§ ---------- */

    const ctx = gsap.context(() => {}, root);

    // ØµØ­Ù†Ù‡â€ŒÛŒ Ù¾Ø§ÛŒØ§Ù†ÛŒ ÙÙ‚Ø· ÙˆØ±Ø¯Ù…Ø§Ø±Ú© Ø§Ø³Øª: Ù†ÙˆØ§Ø± Ùˆ Ù‡Ø§Ù„Ù‡ Ú©Ù†Ø§Ø± Ù…ÛŒâ€ŒØ±ÙˆÙ†Ø¯
    const clearStage = () =>
      ctx.add(() => {
        gsap.to([barWrapRef.current, haloRef.current], { opacity: 0, duration: 0.45, ease: "power1.inOut", overwrite: true });
      });

    const sequenceDone = () => {
      introDone = true;
      update();
      // ØµÙØ­Ù‡ Ù‡Ù†ÙˆØ² Ø¢Ù…Ø§Ø¯Ù‡ Ù†ÛŒØ³Øª: Ù†ÙˆØ§Ø± Ø¨Ø±Ù…ÛŒâ€ŒÚ¯Ø±Ø¯Ø¯ ØªØ§ Ù…Ø¹Ù„ÙˆÙ… Ø¨Ø§Ø´Ø¯ Ú†ÛŒØ²ÛŒ Ø¯Ø± Ø­Ø§Ù„ Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ Ø§Ø³Øª
      if (!exiting && !cancelled) ctx.add(() => gsap.to(barWrapRef.current, { opacity: 1, duration: 0.5 }));
    };

    // Ø¬Ø§ÛŒÚ¯Ø²ÛŒÙ† Ø¨Ø¯ÙˆÙ† WebGL: Ù‡Ù…Ø§Ù† ØªØ±ØªÛŒØ¨ Ø¨Ø§ SVG
    const playSvg = () =>
      ctx.add(() => {
        const mark = markRef.current;
        const wordSvg = wordRef.current;
        const groups = mark.querySelectorAll("[data-group]");
        const letters = Array.from(wordSvg.querySelectorAll("[data-letter]"));
        const shape = maskRef.current;
        gsap.set(mark, { visibility: "visible" });

        if (reduce) {
          shape.parentNode.parentNode.querySelector("[data-word]").removeAttribute("mask");
          gsap
            .timeline({ onComplete: sequenceDone })
            .to(mark, { opacity: 0, duration: 0.35 }, 0.7)
            .call(clearStage, null, 0.9)
            .to(wordSvg, { opacity: 1, duration: 0.45 }, 0.95)
            .to({}, { duration: 0.5 });
          return;
        }

        // Ø´Ú©Ù„ S Ø¯Ø± Ù…Ø®ØªØµØ§Øª ÙˆØ±Ø¯Ù…Ø§Ø±Ú©ØŒ ØªØ§ Ù…Ø§Ø³Ú© Ø¯Ù‚ÛŒÙ‚Ø§Ù‹ Ø±ÙˆÛŒ Ù†Ø´Ø§Ù† Ø¨Ù†Ø´ÛŒÙ†Ø¯
        const m = mark.getBoundingClientRect();
        const w = wordSvg.getBoundingClientRect();
        const unit = w.width / WORD_W;
        const k = m.width / MARK_BOX.w / unit;
        shape.setAttribute(
          "transform",
          `translate(${(m.left - w.left) / unit - MARK_BOX.x * k} ${(m.top - w.top) / unit - MARK_BOX.y * k}) scale(${k})`,
        );
        const squeeze = Math.min(0.62, (m.width * 0.86) / w.width);
        const centers = WORD.map((l) => l.x + l.w / 2 - WORD_W / 2);
        const state = { t: 0 };
        const place = () =>
          letters.forEach((el, i) => {
            const c = squeeze + (1 - squeeze) * state.t;
            el.setAttribute("transform", `translate(${WORD_W / 2 + centers[i] * c} 0) scale(${c} 1) translate(${-WORD[i].w / 2} 0)`);
          });
        place();
        gsap.set(wordSvg, { fill: themeColors.primary });

        gsap
          .timeline({ onComplete: sequenceDone })
          .fromTo(mark, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }, 0.1)
          .to(groups, { opacity: 0, duration: 1.1, stagger: 0.14, ease: "power1.inOut" }, 2.0)
          .to(wordSvg, { opacity: 1, duration: 0.8, ease: "power1.inOut" }, 2.1)
          .fromTo(shape, { attr: { "stroke-width": 0 } }, { attr: { "stroke-width": 2400 }, duration: 1.3, ease: "power1.in" }, 2.5)
          .to(state, { t: 1, duration: 1.5, ease: "power3.inOut", onUpdate: place }, 2.55)
          .to(wordSvg, { fill: themeColors.text, duration: 1.0, ease: "sine.inOut" }, 2.9)
          .call(clearStage, null, 3.9)
          .to({}, { duration: 0.8 }, 4.1);
      });

    /* ---------- Ù…Ø¹Ø±ÙÛŒ Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ Ø¨Ø§ Ø¨Ø§Ø²Ú¯Ø´Øª Ø§Ù…Ù† Ø¨Ù‡ SVG ---------- */

    const fallback = () => {
      if (fellBack || cancelled || exiting) return;
      fellBack = true;
      gsap.ticker.remove(paint);
      try {
        intro?.dispose();
      } catch {}
      intro = null;
      if (hostRef.current) hostRef.current.style.display = "none";
      playSvg();
    };

    ctx.add(() => {
      gsap.to([haloRef.current, barWrapRef.current], { opacity: 1, duration: 1.2, ease: "power1.out" });
    });

    let guard = null;
    if (reduce) {
      playSvg();
    } else {
      // Ø§Ú¯Ø± Ù…Ø§Ú˜ÙˆÙ„ Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ ØªØ§ Û´ Ø«Ø§Ù†ÛŒÙ‡ Ù†Ø±Ø³ÛŒØ¯ (Ø´Ø¨Ú©Ù‡â€ŒÛŒ Ú©Ù†Ø¯)ØŒ Ù†Ø³Ø®Ù‡â€ŒÛŒ SVG Ø¬Ø§ÛŒÚ¯Ø²ÛŒÙ† Ù…ÛŒâ€ŒØ´ÙˆØ¯
      guard = setTimeout(() => {
        if (!intro) fallback();
      }, 4000);
      import("./siryxIntro3d")
        .then(({ createIntro3D }) => {
          if (cancelled || fellBack) return;
          intro = createIntro3D({
            host: hostRef.current,
            anchor: anchorRef.current,
            wordAnchor: wordRef.current,
            onClean: clearStage,
            onSequenceDone: sequenceDone,
            onFail: fallback,
            colors: themeColors,
          });
          gsap.ticker.add(paint);
        })
        .catch(fallback);
    }

    update();

    return () => {
      cancelled = true;
      clearTimeout(guard);
      gsap.ticker.remove(paint);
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
        aria-label="Ø¯Ø± Ø­Ø§Ù„ Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ SIRYX"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        suppressHydrationWarning
        className="fixed inset-0 z-[9999] overflow-hidden"
        style={{ background: "var(--color-bg)" }}
      >
        {/* ØªÙ†Ù‡Ø§ ØªØ²Ø¦ÛŒÙ†: Ù‡Ø§Ù„Ù‡â€ŒÛŒ Ø¨Ø³ÛŒØ§Ø± Ú©Ù…â€ŒØ±Ù†Ú¯ Ù¾Ø´Øª Ù†Ø´Ø§Ù† */}
        <div
          ref={haloRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ opacity: 0, background: "radial-gradient(42% 46% at 50% 45%, color-mix(in srgb, var(--color-primary) 12%, transparent), transparent 72%)" }}
        />

        {/* Ù†Ø´Ø§Ù† Ùˆ ÙˆØ±Ø¯Ù…Ø§Ø±Ú© Ù‡Ø± Ø¯Ùˆ Ø¯Ù‚ÛŒÙ‚Ø§Ù‹ ÙˆØ³Ø· ØµÙØ­Ù‡â€ŒØ§Ù†Ø¯Ø› Ø¯Ø± Ø­Ø§Ù„Øª Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ Ù¾Ù†Ù‡Ø§Ù† Ù…ÛŒâ€ŒÙ…Ø§Ù†Ù†Ø¯ Ùˆ ÙÙ‚Ø· Ø§Ù†Ø¯Ø§Ø²Ù‡ Ù…ÛŒâ€ŒØ¯Ù‡Ù†Ø¯ */}
        <div ref={stageRef} className="absolute inset-0 grid place-items-center">
          <div ref={anchorRef} className="col-start-1 row-start-1 w-[min(300px,56vw,36svh)]" style={{ aspectRatio: `${MARK_BOX.w} / ${MARK_BOX.h}` }}>
            <svg
              ref={markRef}
              viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`}
              aria-hidden="true"
              className="size-full overflow-visible"
              style={{ visibility: "hidden" }}
            >
              <defs>
                <filter id="siryx-orange-tone" colorInterpolationFilters="sRGB">
                  <feColorMatrix type="saturate" values="0" result="gray" />
                  <feComponentTransfer in="gray">
                    <feFuncR type="linear" slope="0.80" intercept="0.12" />
                    <feFuncG type="linear" slope="0.42" intercept="0.04" />
                    <feFuncB type="linear" slope="0.18" intercept="0.025" />
                  </feComponentTransfer>
                </filter>
                <image
                  id="siryx-mark-texture"
                  href={MARK_TEXTURE}
                  x={MARK_BOX.x}
                  y={MARK_BOX.y}
                  width={MARK_BOX.w}
                  height={MARK_BOX.h}
                  preserveAspectRatio="none"
                  filter="url(#siryx-orange-tone)"
                />
                {GROUPS.map((g) => (
                  <clipPath key={g.id} id={`siryx-clip-${g.id}`}>
                    <path d={g.d} />
                  </clipPath>
                ))}
              </defs>
              {GROUPS.map((g) => (
                <g key={g.id} data-group="">
                  <use href="#siryx-mark-texture" clipPath={`url(#siryx-clip-${g.id})`} />
                </g>
              ))}
            </svg>
          </div>

          <svg
            ref={wordRef}
            viewBox={`0 0 ${WORD_W} ${WORD_H}`}
            role="img"
            aria-label="SIRYX"
            className="col-start-1 row-start-1 w-[min(560px,80vw)] overflow-visible"
            style={{ opacity: 0, fill: "var(--color-text)" }}
          >
            {/* Ù…Ø§Ø³Ú© SVG Ø¬Ø§ÛŒÚ¯Ø²ÛŒÙ†: Ø´Ú©Ù„ S Ú©Ù‡ Ø¨Ø§ Ø¶Ø®ÛŒÙ… Ø´Ø¯Ù† Ø®Ø· Ø¯ÙˆØ±Ø´ Ø¨Ø²Ø±Ú¯ Ù…ÛŒâ€ŒØ´ÙˆØ¯ */}
            <mask id="siryx-word-mask" maskUnits="userSpaceOnUse" x={-WORD_W} y={-WORD_W} width={WORD_W * 3} height={WORD_W * 3}>
              <g ref={maskRef} fill="#fff" stroke="#fff" strokeWidth="0" strokeLinejoin="round">
                {GROUPS.map((g) => (
                  <path key={g.id} d={g.d} />
                ))}
              </g>
            </mask>
            <g data-word="" mask="url(#siryx-word-mask)">
              {WORD.map((letter, i) => (
                <g key={i} data-letter="" transform={`translate(${letter.x} 0)`}>
                  {letter.parts.map((part, j) => (
                    <polygon key={j} points={part.pts} />
                  ))}
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* Ø¨ÙˆÙ… Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ */}
        <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />

        {/* Ù¾ÛŒØ´Ø±ÙØª Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ */}
        <div
          ref={barWrapRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[7svh] mx-auto flex w-[min(220px,52vw)] flex-col items-center gap-3"
          style={{ opacity: 0 }}
        >
          <div ref={barRef} className="h-px w-full" style={{ background: "var(--color-border)" }}>
            <div ref={fillRef} className="h-full w-full origin-left" style={{ transform: "scaleX(0)", background: "var(--color-primary)" }} />
          </div>
          <span ref={pctRef} className="text-[11px] leading-none tabular-nums select-none" style={{ color: "var(--color-muted)" }}>
            0%
          </span>
        </div>
      </div>

      {/* Ø¨Ø§Ø²Ø¯ÛŒØ¯ Ø¨Ø¹Ø¯ÛŒ Ø¯Ø± Ù‡Ù…ÛŒÙ† Ù†Ø´Ø³Øª: Ù‚Ø¨Ù„ Ø§Ø² Ø§ÙˆÙ„ÛŒÙ† Ø±Ù†Ø¯Ø±ØŒ Ù„ÙˆØ¯Ø± Ø±Ø§ Ù…Ø®ÙÛŒ Ù…ÛŒâ€ŒÚ©Ù†Ø¯ ØªØ§ Ù‡ÛŒÚ† ÙÙ„Ø´ÛŒ Ø¯ÛŒØ¯Ù‡ Ù†Ø´ÙˆØ¯ */}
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


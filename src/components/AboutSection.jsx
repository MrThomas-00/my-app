"use client";

import { useEffect, useId, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircuitS, ImageFrame, InfoRow, VerticalLabel } from "./AboutParts";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const DEFAULT_CONTENT = {
  label: { main: "درباره", accent: "ما" },
  eyebrow: "ما چه کسانی هستیم؟",
  title: { main: "SIR", accent: "YX" },
  tagline: { main: "فراتر از طراحی،", accent: "خلق تجربه" },
  rows: [
    { icon: "code", label: "استودیوی دیجیتال", value: "طراحی و توسعه وب" },
    { icon: "rocket", label: "تمرکز ما", value: "خلق تجربه‌های مدرن وب" },
    { icon: "layers", label: "حوزه تخصصی", value: "طراحی رابط کاربری و تجربه کاربری" },
    {
      icon: "info",
      label: "هدف ما",
      value: "ساخت تجربه‌های دیجیتال مدرن، سریع و زیبا با تمرکز بر کیفیت و خلاقیت.",
      stacked: true,
    },
  ],
  primaryCta: { text: "بیشتر درباره ما", href: "/about" },
  secondaryCta: { text: "مشاهده کارهامون", href: "/portfolio" },
};

// Mobile first. 700px: tablet. 1100px: proportions measured from the 1802px reference.
// These are container widths, and --u is one pixel of the reference.
const GRID =
  "mx-auto grid max-w-[560px] gap-x-3.5 gap-y-10 px-5 pt-12 pb-14 @min-[700px]:max-w-none @min-[700px]:items-start @min-[700px]:gap-x-6 @min-[700px]:px-7 @min-[700px]:py-[72px] @min-[1100px]:max-w-[1802px] @min-[1100px]:gap-x-0 @min-[1100px]:px-0 @min-[1100px]:pt-[calc(98*var(--u))] @min-[1100px]:pb-[calc(95*var(--u))] @min-[1100px]:[--u:calc(min(100cqw,1802px)/1802)]";

const GRID_SIDE = {
  right:
    "grid-cols-[44px_minmax(0,1fr)] [grid-template-areas:'label_image'_'copy_copy'] @min-[700px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_44px] @min-[700px]:[grid-template-areas:'copy_image_label'] @min-[1100px]:grid-cols-[calc(470*var(--u))_calc(620*var(--u))_calc(72*var(--u))_calc(464*var(--u))_calc(176*var(--u))] @min-[1100px]:[grid-template-areas:'._copy_._image_label']",
  left: "grid-cols-[minmax(0,1fr)_44px] [grid-template-areas:'image_label'_'copy_copy'] @min-[700px]:grid-cols-[44px_minmax(0,1fr)_minmax(0,1.2fr)] @min-[700px]:[grid-template-areas:'label_image_copy'] @min-[1100px]:grid-cols-[calc(176*var(--u))_calc(464*var(--u))_calc(72*var(--u))_calc(620*var(--u))_calc(470*var(--u))] @min-[1100px]:[grid-template-areas:'label_image_._copy_.']",
};

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-(--color-primary)";

// ::before is the accent plate peeking out, ::after is the face.
const PRIMARY = [
  "group/cta relative isolate flex min-h-14 min-w-60 items-center justify-between gap-8 ps-[30px] pe-[34px] text-[15px] font-bold text-(--color-bg) transition-colors duration-300 hover:text-(--color-on-primary) [html[data-theme='light']_&]:text-(--color-text)",
  "before:absolute before:inset-0 before:-z-10 before:translate-x-1 before:translate-y-0.5 before:bg-(--color-primary) before:transition before:duration-300 hover:before:translate-x-[7px] hover:before:translate-y-1 motion-reduce:before:transition-none",
  "after:absolute after:inset-0 after:-z-10 after:bg-(--color-text) after:transition after:duration-300 hover:after:bg-(--color-primary) motion-reduce:after:transition-none [html[data-theme='light']_&]:after:bg-(--color-surface)",
  "before:[clip-path:polygon(12px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%,0_12px)] after:[clip-path:polygon(12px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%,0_12px)]",
  "@min-[700px]:min-w-[190px] @min-[700px]:ps-6 @min-[700px]:pe-[26px]",
  "@min-[1100px]:min-h-[max(48px,calc(64*var(--u)))] @min-[1100px]:min-w-[calc(314*var(--u))] @min-[1100px]:ps-[calc(37*var(--u))] @min-[1100px]:pe-[calc(38*var(--u))] @min-[1100px]:text-[length:max(14px,calc(22*var(--u)))]",
  FOCUS,
].join(" ");

const SECONDARY = [
  "relative inline-block py-2.5 text-[14px] text-(--color-muted) transition-colors duration-300 hover:text-(--color-text) [html[data-theme='light']_&]:text-(--color-primary) [html[data-theme='light']_&]:hover:text-(--color-text) @min-[1100px]:text-[length:max(13px,calc(20*var(--u)))]",
  "before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-(--color-border)",
  "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-[0.35] after:bg-(--color-primary) after:transition-transform after:duration-[400ms] hover:after:scale-x-100 motion-reduce:after:transition-none",
  FOCUS,
].join(" ");

/**
 * image:     your <img> or next/image element. A placeholder shows when omitted.
 * imageSide: "right" follows the brief, "left" matches the reference picture.
 * dir:       "ltr" or "rtl" (text only; the image position follows imageSide).
 * lang:      language of the text.
 * content:   same shape as DEFAULT_CONTENT.
 */
export default function AboutSection({
  image,
  dir = "rtl",
  lang = "fa",
  imageSide = "left",
  content = DEFAULT_CONTENT,
}) {
  const rootRef = useRef(null);
  const titleId = useId();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(root);
        const timeline = (trigger, delay = 0) =>
          gsap.timeline({
            delay,
            defaults: { ease: "power3.out", duration: 0.8 },
            // Reachable even when the section is first or last on the page.
            scrollTrigger: { trigger, start: "top bottom-=80", once: true },
          });
        const rise = { autoAlpha: 0, y: 18, clearProps: "transform,opacity,visibility" };

        // Image: wipe upward while the picture settles.
        timeline(q("figure")[0])
          .fromTo(
            q("[data-reveal]"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath" },
          )
          .from(q("[data-media]"), { scale: 1.12, duration: 1.6, clearProps: "transform" }, 0)
          .from(q("[data-corner]"), { autoAlpha: 0, clearProps: "opacity,visibility" }, 0.8)
          .from(q("[data-label]"), rise, 0.4)
          .from(q("[data-circuit]"), { autoAlpha: 0, duration: 1.6, clearProps: "opacity,visibility" }, 0.3);

        // Each block has its own trigger, so stacked mobile content animates when seen.
        timeline(q("[data-heading]")[0], 0.15).from(q("[data-heading] > *"), { ...rise, stagger: 0.1 });
        timeline(q("[data-rows]")[0], 0.35).from(q("[data-row]"), { ...rise, stagger: 0.1 });
        timeline(q("[data-ctas]")[0], 0.55).from(q("[data-ctas] > *"), { ...rise, stagger: 0.1 });
      },
      root,
    );

    return () => media.revert();
  }, []);

  const { label, eyebrow, title, tagline, rows, primaryCta, secondaryCta } = content;
  const isRtl = dir === "rtl";
  // The S sits on the side opposite the image.
  const circuitSide = imageSide === "right" ? "left" : "right";

  return (
    <section
      ref={rootRef}
      aria-labelledby={titleId}
      className="@container relative isolate overflow-hidden bg-(--color-bg) leading-[normal] text-(--color-text) [background-image:radial-gradient(40%_45%_at_0%_0%,var(--color-glow),transparent_70%),radial-gradient(38%_50%_at_100%_100%,var(--color-glow),transparent_70%)] [direction:ltr] motion-reduce:**:transition-none!"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background-image:radial-gradient(var(--color-dots-muted)_1px,transparent_1.5px)] [background-size:28px_28px] [mask-image:linear-gradient(105deg,#000,transparent_30%,transparent_70%,#000)]"
      />

      <div className={`${GRID} ${GRID_SIDE[imageSide]}`}>
        <CircuitS side={circuitSide} />

        <div dir={dir} lang={lang} className="min-w-0 text-start [grid-area:copy] @min-[1100px]:pt-[calc(5*var(--u))]">
          <header data-heading>
            <p
              className={`text-[15px] leading-[1.2] text-(--color-muted) @min-[1100px]:text-[length:max(14px,calc(24*var(--u)))] ${isRtl ? "" : "tracking-[0.02em]"}`}
            >
              {eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="mt-3 block h-1 w-12 bg-(--color-primary) @min-[1100px]:mt-[calc(14*var(--u))] @min-[1100px]:w-[calc(48*var(--u))]"
            />
            <h2
              id={titleId}
              dir="ltr"
              className={`mt-3 text-[length:clamp(52px,17cqw,76px)] leading-none font-extrabold @min-[700px]:text-[length:clamp(52px,8cqw,76px)] @min-[1100px]:mt-[calc(12*var(--u))] @min-[1100px]:text-[length:calc(86*var(--u))] ${isRtl ? "text-right" : ""}`}
            >
              {title.main}
              <em className="text-(--color-primary) not-italic [unicode-bidi:isolate]">{title.accent}</em>
            </h2>
            <p
              dir="rtl"
              lang="fa"
              className="mt-1.5 w-fit max-w-full text-[length:clamp(28px,8.5cqw,40px)] leading-[1.4] font-bold @min-[700px]:text-[length:clamp(27px,4cqw,38px)] @min-[1100px]:mt-[calc(4*var(--u))] @min-[1100px]:text-[length:calc(44*var(--u))]"
            >
              {tagline.main} <em className="text-(--color-primary) not-italic">{tagline.accent}</em>
            </p>
          </header>

          <ul
            data-rows
            className="mt-8 grid gap-4 @min-[1100px]:mt-[calc(50*var(--u))] @min-[1100px]:gap-[calc(13.5*var(--u))]"
          >
            {rows.map((row) => (
              <InfoRow key={row.label} {...row} />
            ))}
          </ul>

          <div
            data-ctas
            className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-6 @min-[700px]:gap-x-6 @min-[1100px]:mt-[calc(48*var(--u))] @min-[1100px]:gap-x-[calc(68*var(--u))] @min-[1100px]:gap-y-5"
          >
            {/* GSAP animates these wrappers, CSS handles hover on the links. */}
            <div>
              <a href={primaryCta.href} className={PRIMARY}>
                <span>{primaryCta.text}</span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={`size-[22px] flex-none fill-none stroke-current transition duration-300 [stroke-width:1.8] group-hover/cta:-translate-y-[3px] ${
                    isRtl ? "-scale-x-100 group-hover/cta:-translate-x-[3px]" : "group-hover/cta:translate-x-[3px]"
                  }`}
                >
                  <path d="M6 18L18 6M8 6h10v10" />
                </svg>
              </a>
            </div>
            <div>
              <a href={secondaryCta.href} className={`${SECONDARY} ${isRtl ? "" : "tracking-[0.16em]"}`}>
                {secondaryCta.text}
              </a>
            </div>
          </div>
        </div>

        <ImageFrame placeholder={content.imagePlaceholder}>{image}</ImageFrame>
        <VerticalLabel main={label.main} accent={label.accent} dir={dir} lang={lang} />
      </div>
    </section>
  );
}

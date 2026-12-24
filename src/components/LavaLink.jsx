"use client";

import SpecularButton from "./SpecularButton";

export default function LavaLink() {
  return (
    <SpecularButton
      href="/projects"
      size="md"
      radius={999}
      tint="var(--hero-button-tint)"
      tintOpacity={0.96}
      blur={2}
      textColor="var(--hero-button-text)"
      lineColor="#FFD5C4"
      baseColor="#FF7547"
      intensity={1.35}
      idleIntensity={0.42}
      followMouse
      proximity={260}
      className="group !text-xs  gap-3 border border-[var(--color-primary)]/50 px-6 py-3.5 font-normal shadow-[0_8px_30px_var(--color-glow)] transition-transform duration-300 hover:-translate-y-0.5 sm:!text-sm sm:px-8 sm:py-4"
    >
      <span>دیدن کارهامون</span>
      <svg viewBox="0 0 24 24" className="size-4 text-[var(--hero-button-icon)] transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </SpecularButton>
  );
}

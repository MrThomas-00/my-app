import Link from "next/link";
import FuzzyText from "@/components/FuzzyText";

export const metadata = {
  title: "صفحه پیدا نشد",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main
      data-no-loader
      dir="rtl"
      className="tv-static relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-bg)] px-6 text-center text-[var(--color-primary)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_9%,transparent),transparent_68%)] blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <p className="mb-5 font-[family-name:var(--font-Michroma)] text-xs tracking-[0.5em] text-[var(--color-primary)]">
          SIRYX / ERROR
        </p>

        <div className="flex items-center justify-center">
          <FuzzyText
            fontSize="clamp(110px, 25vw, 230px)"
            fontWeight={900}
            fontFamily="Michroma"
            color="currentColor"
            baseIntensity={0.15}
            hoverIntensity={0.65}
            fuzzRange={35}
            direction="horizontal"
            trigger="hover"
            transitionDuration={15}
            intro
            introDuration={1600}
            glitchMode
            glitchInterval={5000}
            glitchDuration={250}
            letterSpacing={5}
            fps={50}
          >
            404
          </FuzzyText>
        </div>

        <h2 className="mt-8 text-2xl font-bold text-[var(--color-text)] md:text-3xl">
          این صفحه وجود نداره!
        </h2>

        <p className="mx-auto mt-4 max-sm:mx-12 max-w-md text-sm leading-8 text-[var(--color-muted)] md:text-base">
          انگار مسیری که دنبالش بودی توی این دنیا پیدا نشد.
          شاید بهتر باشه برگردی و از یه مسیر دیگه ادامه بدی.
        </p>

          <Link
            href="/"
            className="
            mt-6 inline-flex
              group flex items-center gap-2
              rounded-full border border-[var(--color-primary)]
              bg-[var(--color-bg)]/50
              px-5 py-3 text-xs
              text-[var(--color-text)]
              shadow-[0_0_24px_var(--color-glow),inset_0_0_18px_var(--color-glow)]
              backdrop-blur transition
              hover:bg-[var(--color-primary)]
              hover:text-[var(--color-on-primary)]
              sm:gap-3 sm:px-7 sm:py-3.5 sm:text-sm
              md:px-8 md:py-4
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="
                size-4 text-[var(--color-primary)]
                transition group-hover:translate-x-1
                group-hover:text-[var(--color-on-primary)]
                sm:size-5
              "
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>

            <span>برگشتن به صفحه اصلی</span>
          </Link>
      </div>

      <div className="absolute bottom-8 font-[family-name:var(--font-Michroma)] text-[10px] tracking-[0.3em] text-[var(--color-muted)]/60">
        SIRYX DIGITAL STUDIO © 2026
      </div>
    </main>
  );
}
const ICONS = {
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4.500l-4 15" />,
  rocket: (
    <path d="M14.5 4.500C17 3 19.500 3 21 3c0 1.500 0 4-1.500 6.500L14 15l-5-5 5.500-5.500zM10 9H6l-3 4h4M15 14v4l-4 3v-4M7 15c-2 .500-3 2-3.500 5.500C7 20 8.500 19 9 17M16 8h.010" />
  ),
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 12.500l9 5 9-5M3 16.500l9 5 9-5" />,
  info: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v6M12 7.500h.010" />,
};

export function InfoRow({ icon, label, value, stacked = false }) {
  return (
    <li
      data-row
      className={`group/row flex min-w-0 gap-[18px] @min-[700px]:gap-3.5 @min-[1100px]:min-h-[calc(54*var(--u))] @min-[1100px]:gap-[calc(36*var(--u))] ${stacked ? "items-start" : "items-center"}`}
    >
      <span
        aria-hidden="true"
        className="relative grid h-[46px] w-12 flex-none place-items-center @min-[700px]:h-10 @min-[700px]:w-[42px] @min-[1100px]:h-[calc(54*var(--u))] @min-[1100px]:w-[calc(57*var(--u))]"
      >
        <svg
          viewBox="0 0 56 54"
          className="absolute inset-0 size-full fill-transparent stroke-(--color-border) transition-[fill,stroke] duration-[350ms] [stroke-linejoin:round] [stroke-width:1.4] group-hover/row:fill-(--color-glow) group-hover/row:stroke-(--color-primary)"
        >
          <path d="M13 1H43L55 13V41L43 53H13L1 41V13Z" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="relative size-[46%] fill-none stroke-(--color-text) transition-[stroke] duration-[350ms] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] group-hover/row:stroke-(--color-primary)"
        >
          {ICONS[icon]}
        </svg>
      </span>

      <div
        className={`min-w-0 text-[15px] leading-[1.45] @min-[700px]:text-[14px] @min-[1100px]:text-[length:max(14px,calc(22*var(--u)))] @min-[1100px]:leading-[1.4] ${
          stacked
            ? "block @min-[1100px]:pt-[calc(3*var(--u))]"
            : "flex flex-wrap items-baseline gap-x-3 @min-[1100px]:gap-x-[calc(14*var(--u))]"
        }`}
      >
        <strong className="font-bold">{label}</strong>
        {!stacked && (
          <span aria-hidden="true" className="text-(--color-muted)">
            /
          </span>
        )}
        <span
          className={`text-(--color-muted) ${stacked ? "block max-w-[34em] @min-[1100px]:max-w-[calc(540*var(--u))]" : ""}`}
        >
          {value}
        </span>
      </div>
    </li>
  );
}

// Cut top-left and bottom-right corners.
const CUT =
  "[clip-path:polygon(var(--cut)_0,100%_0,100%_calc(100%_-_var(--cut)),calc(100%_-_var(--cut))_100%,0_100%,0_var(--cut))]";

/** Rectangular image frame. Pass your own <img> or next/image as children. */
export function ImageFrame({ children, placeholder }) {
  return (
    <figure className="group/figure relative aspect-[464/649] w-full min-w-0 self-start [grid-area:image]">
      <div data-reveal className="size-full">
        <div
          className={`size-full bg-(--color-border) p-px [--cut:22px] @min-[1100px]:[--cut:calc(24*var(--u))] ${CUT}`}
        >
          <div className={`relative size-full overflow-hidden bg-(--color-secondary) ${CUT}`}>
            {/* "relative" is required for next/image with fill */}
            <div
              data-media
              className="relative size-full [&_:is(img,video)]:block [&_:is(img,video)]:size-full [&_:is(img,video)]:object-cover [&_:is(img,video)]:transition-transform [&_:is(img,video)]:duration-[900ms] [&_:is(img,video)]:ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/figure:[&_:is(img,video)]:scale-[1.035]"
            >
              {children ?? (
                <div className="flex size-full flex-col items-center justify-center gap-3.5 p-4 text-center text-sm leading-[normal] text-(--color-muted) [background-image:linear-gradient(160deg,var(--color-surface),var(--color-secondary))]">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-10 fill-none stroke-current [stroke-width:1.2]"
                  >
                    <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.500 9h.010" />
                  </svg>
                  <span>{placeholder}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {["-top-px -left-px", "-right-px -bottom-px rotate-180"].map((position) => (
        <svg
          key={position}
          data-corner
          viewBox="0 0 54 56"
          aria-hidden="true"
          className={`pointer-events-none absolute aspect-[54/56] w-[51.7px] overflow-visible fill-none stroke-(--color-primary) [filter:drop-shadow(0_0_5px_var(--color-primary))] [stroke-width:3] @min-[1100px]:w-[calc(54*var(--u))] ${position}`}
        >
          <path d="M1.500 55V24L24 1.500H53" />
        </svg>
      ))}
    </figure>
  );
}

export function VerticalLabel({ main, accent, lang, dir }) {
  return (
    <div
      data-label
      aria-hidden="true"
      className="flex min-h-0 flex-col items-center gap-6 pt-2 pb-6 [grid-area:label] @min-[700px]:h-[calc((100cqw_-_148px)/2.2*649/464)] @min-[1100px]:h-[calc(649*var(--u))] @min-[1100px]:gap-[calc(34*var(--u))] @min-[1100px]:pt-[calc(12*var(--u))] @min-[1100px]:pb-[calc(26*var(--u))]"
    >
      <span className="relative w-px flex-1 [background-image:linear-gradient(transparent,var(--color-primary))] after:absolute after:-bottom-[3px] after:-left-[3px] after:size-[7px] after:rounded-full after:bg-(--color-primary) after:shadow-[0_0_8px_var(--color-primary)]" />
      {/* Right-to-left text already runs bottom to top, so it needs no flip. */}
      <span
        className={`text-[32px] leading-none font-extrabold whitespace-nowrap [writing-mode:vertical-rl] @min-[1100px]:text-[length:calc(62*var(--u))] ${dir === "rtl" ? "" : "rotate-180"}`}
      >
        <span dir={dir} lang={lang}>
          {main} <em className="text-(--color-primary) not-italic">{accent}</em>
        </span>
      </span>
    </div>
  );
}

/** Decorative circuit-style "S" outline (desktop only). */
export function CircuitS({ side }) {
  return (
    <svg
      data-circuit
      viewBox="0 0 308 570"
      aria-hidden="true"
      className={`absolute top-[calc(143*var(--u))] -z-10 hidden h-[calc(570*var(--u))] w-[calc(308*var(--u))] overflow-visible fill-none stroke-(--color-border) [stroke-width:1.5] @min-[1100px]:block ${
        side === "left"
          ? "left-[calc(28*var(--u))] [mask-image:linear-gradient(90deg,#000_55%,transparent)]"
          : "right-0"
      }`}
    >
      {side === "right" && <path d="M-185 27L-35 -143" />}
      <path d="M308 5H153L2 152V282L100 372H196V424L166 448H42" />
      <path d="M308 50H155L68 135V220L100 250H180L208 278V420L180 448" />
      <path d="M92 390L8 456V535L30 562H206L308 490" />
      <path d="M308 140H176L134 178V204L164 226M308 152H182L146 184M42 436H160" />
      {[
        [40, 153],
        [172, 214],
        [105, 391],
      ].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r="8" />
      ))}
      {[
        [2, 153],
        [281, 342],
        [10, 534],
      ].map(([x, y]) => (
        <circle
          key={y}
          cx={x}
          cy={y}
          r="4"
          className="fill-(--color-primary) stroke-none [filter:drop-shadow(0_0_6px_var(--color-primary))]"
        />
      ))}
    </svg>
  );
}

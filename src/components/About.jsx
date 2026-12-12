"use client";

/**
 * SIRYX — About page (single file)
 * Next.js (App Router) + Tailwind CSS
 *
 * deps:  npm i react-icons lucide-react
 * images (put in /public/images): studio.jpg, sam.jpg, siavash.jpg
 * use:   app/about/page.jsx  →  export { default } from "@/about";
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Vazirmatn, Space_Grotesk } from "next/font/google";
import {ArrowLeft, Check, Code, MessageSquare, Moon, PenTool, Send, Sun,} from "lucide-react";
import {
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiTailwindcss,
  SiGreensock, SiNodedotjs, SiFigma, SiGithub, SiTelegram, SiDiscord,
} from "react-icons/si";

const vazir = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazir", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

/* ───────────── Brand tokens (the only source of color) ───────────── */
const THEMES = {
  dark: {
    "--pr": "#7C5CFF", "--prs": "color-mix(in srgb,#7C5CFF,#000 22%)",
    "--lav": "color-mix(in srgb,#7C5CFF,#fff 42%)",
    "--bg": "#0B0D14", "--sec": "#121624", "--sf": "#1A2030", "--bd": "#2A3145",
    "--tx": "#F5F6FC", "--mu": "#969CB0", "--gl": "rgba(124,92,255,.18)",
    "--dots": "rgba(173,255,47,.14)", "--dm": "#2A3145", "--onp": "#FFFFFF",
  },
  light: {
    "--pr": "#6547D8", "--prs": "#6547D8", "--lav": "#6547D8",
    "--bg": "#F5F4FA", "--sec": "#EBE9F4", "--sf": "#FFFFFF", "--bd": "#DCD8EA",
    "--tx": "#171525", "--mu": "#716D82", "--gl": "rgba(101,71,216,.12)",
    "--dots": "rgba(101,71,216,.30)", "--dm": "rgba(101,71,216,.30)", "--onp": "#FFFFFF",
  },
};

/* ───────────── Shared class strings ───────────── */
const card =
  "border border-[var(--bd)] rounded-[20px] backdrop-blur-xl bg-[color-mix(in_srgb,var(--sf)_82%,transparent)]";
const btn =
  "inline-flex items-center gap-2.5 min-h-12 rounded-full px-7 py-3 font-bold text-[var(--onp)] bg-[var(--prs)] hover:bg-[var(--pr)] transition shadow-[0_8px_28px_var(--gl)]";
const sec = "pt-24 max-md:pt-16";

/* ───────────── Data ───────────── */
const NAV = [
  { href: "/", label: "خانه" },
  { href: "/work", label: "کارهامون" },
  { href: "/services", label: "خدمات" },
  { href: "/about", label: "درباره ما", active: true },
  { href: "#contact", label: "تماس با ما" },
];

const TECHS = [
  { name: "React", hint: "رابط کاربری", Icon: SiReact },
  { name: "Next.js", hint: "فریم‌ورک وب", Icon: SiNextdotjs },
  { name: "JavaScript", hint: "زبان برنامه‌نویسی", Icon: SiJavascript },
  { name: "TypeScript", hint: "کد ایمن و مقیاس‌پذیر", Icon: SiTypescript },
  { name: "Tailwind CSS", hint: "استایل‌دهی", Icon: SiTailwindcss },
  { name: "GSAP", hint: "انیمیشن", Icon: SiGreensock },
  { name: "Node.js", hint: "بک‌اند", Icon: SiNodedotjs },
  { name: "Figma", hint: "طراحی", Icon: SiFigma },
  { name: "UI/UX Design", hint: "تجربه کاربری", Icon: PenTool },
];

const TEAM = [
  {
    name: "سام", role: "Frontend Developer", photo: "/images/sam.jpg",
    bio: "توسعه‌دهنده‌ی فرانت‌اند؛ علاقه‌مند به طراحی رابط کاربری و انیمیشن.",
    links: { github: "#", telegram: "#", discord: "#" },
  },
  {
    name: "سیاوش", role: "Fullstack Developer", photo: "/images/siavash.jpg",
    bio: "توسعه‌دهنده‌ی فول‌استک؛ علاقه‌مند به کدنویسی و ساخت محصولات پایدار.",
    links: { github: "#", telegram: "#", discord: "#" },
  },
];

const STEPS = [
  { label: "مشاوره و بررسی ایده", Icon: MessageSquare },
  { label: "طراحی و برنامه‌ریزی", Icon: PenTool },
  { label: "توسعه و پیاده‌سازی", Icon: Code },
  { label: "تحویل و پشتیبانی", Icon: Check },
];

/* ───────────── Small helpers (same file) ───────────── */
function Logo({ size = 40, tagline = false }) {
  return (
    <span dir="ltr" className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
        <path d="M10 4h26l-7 10H3z" fill="var(--lav)" />
        <path d="M8 15h24l-6 10H2z" fill="var(--pr)" />
        <path d="M4 36h26l7-10H11z" fill="var(--prs)" />
      </svg>
      <span className="font-[family-name:var(--font-grotesk)]">
        <span className="block text-2xl font-bold leading-none tracking-[0.14em]">SIRYX</span>
        {tagline && <span className="mt-1 block text-sm text-[var(--mu)]">Build Better Together</span>}
      </span>
    </span>
  );
}

function Header({ eyebrow, before, accent, after, text, bar = true, h1 = false, className = "" }) {
  const Tag = h1 ? "h1" : "h2";
  return (
    <div className={className}>
      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--bd)] bg-[var(--sec)] px-3.5 py-1 text-sm">
        <i className="size-[7px] rounded-full bg-[var(--pr)]" />
        {eyebrow}
      </span>
      <Tag
        className={`mb-2.5 mt-4 font-extrabold leading-tight ${
          h1 ? "text-[clamp(2.5rem,6vw,4rem)]" : "text-[clamp(2.1rem,4.4vw,3rem)]"
        }`}
      >
        {before} <span className="text-[var(--lav)]">{accent}</span> {after}
      </Tag>
      <p className="text-[var(--mu)]">{text}</p>
      {bar && <div className="mt-[18px] h-[3px] w-14 rounded-full bg-[var(--pr)]" />}
    </div>
  );
}

/* ───────────── Page ───────────── */
export default function About() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    try {
      if (localStorage.getItem("siryx-theme") === "light") setTheme("light");
    } catch {}
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("siryx-theme", next); } catch {}
  };

  return (
    <div
      dir="rtl"
      lang="fa"
      className={`${vazir.variable} ${grotesk.variable} relative min-h-screen overflow-hidden bg-[var(--bg)] font-[family-name:var(--font-vazir)] leading-[1.8] text-[var(--tx)] antialiased`}
      style={{
        ...THEMES[theme],
        backgroundImage: "radial-gradient(var(--dm) 1px, transparent 1.6px)",
        backgroundSize: "30px 30px",
      }}
    >
      {/* ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[620px] rounded-full bg-[radial-gradient(circle,var(--gl),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute -left-44 top-[1500px] size-[560px] rounded-full bg-[radial-gradient(circle,var(--gl),transparent_70%)] max-md:hidden" />

      <div className="relative mx-auto mt-20 max-w-[1240px] px-5 md:px-8">

        <main>
          {/* ═════════ HERO ═════════ */}
          <section className="flex flex-wrap items-center gap-12 pt-7">
            <div className="min-w-0 flex-1 basis-[420px]">
              <Header
                h1
                bar={false}
                eyebrow="درباره ما"
                accent="ما"
                after="کی هستیم؟"
                text="ما یک استودیوی دیجیتال خلاق و مستقل به نام SIRYX هستیم؛ تیمی دونفره که با عشق به تکنولوژی، طراحی و دنیای وب، تجربه‌های دیجیتال مدرن، سریع و زیبا می‌سازد."
              />
              <p className="mb-8 mt-4 text-[var(--mu)]">
                رویکرد ما ساده است: طراحی دقیق، توسعه‌ی تمیز و توجه به جزئیات. هدف ما فقط ساخت یک
                وب‌سایت نیست؛ می‌خواهیم ایده‌ی شما را به یک تجربه‌ی واقعی تبدیل کنیم.
              </p>
              <Link href="#skills" className={btn}>
                بیشتر بدونید <ArrowLeft className="size-5" />
              </Link>
            </div>

            {/* swap /public/images/studio.jpg with your cinematic workspace photo */}
            <div className="relative min-h-[420px] min-w-0 flex-[1.25] basis-[460px] overflow-hidden rounded-[26px] border border-[var(--bd)] bg-[var(--sec)] shadow-[0_30px_80px_var(--gl)]">
              <Image
                src="/images/studio.jpg"
                alt="فضای کار استودیو SIRYX"
                fill
                priority
                sizes="(min-width: 1024px) 700px, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(160deg,transparent_40%,var(--gl))]" />
            </div>
          </section>

          {/* ═════════ SKILLS ═════════ */}
          <section id="skills" className={`flex flex-wrap items-center gap-12 ${sec}`}>
            <Header
              className="min-w-0 flex-1 basis-[320px]"
              eyebrow="مهارت‌های ما"
              before="آنچه"
              accent="بلدمون"
              text="ما در زمینه‌های مختلف فعالیت می‌کنیم و همیشه در حال یادگیری و پیشرفت هستیم."
            />
            <ul className="grid min-w-0 flex-[2] basis-[560px] grid-cols-3 gap-4 max-md:grid-cols-2">
              {TECHS.map(({ name, hint, Icon }) => (
                <li key={name} className={`${card} flex items-center gap-3.5 p-[18px] transition hover:border-[var(--pr)]`}>
                  <span className="grid size-12 flex-none place-items-center rounded-[14px] border border-[var(--bd)] bg-[var(--gl)] text-[var(--lav)]">
                    <Icon className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <div dir="ltr" className="text-right font-[family-name:var(--font-grotesk)] font-semibold">{name}</div>
                    <div className="text-[13px] text-[var(--mu)]">{hint}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ═════════ TEAM ═════════ */}
          <section className={`flex flex-wrap items-center gap-8 ${sec}`}>
            <Header
              className="min-w-0 flex-1 basis-[240px]"
              eyebrow="اعضای تیم"
              before="تیم"
              accent="ما"
              text="دو نفر، یک هدف مشترک: ساختن تجربه‌های بهتر در دنیای وب."
            />
            <div className="flex min-w-0 flex-[3] basis-[640px] flex-wrap gap-6">
              {TEAM.map((m) => (
                <article
                  key={m.name}
                  className={`${card} flex min-h-[260px] min-w-0 flex-1 basis-[360px] overflow-hidden max-md:flex-col-reverse`}
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-6">
                    <h3 className="text-2xl font-bold">{m.name}</h3>
                    <div dir="ltr" className="text-right font-semibold text-[var(--lav)]">{m.role}</div>
                    <p className="text-[15px] text-[var(--mu)]">{m.bio}</p>
                    <div className="mt-auto flex gap-2 pt-3.5">
                      {[
                        { k: "github", label: "GitHub", Icon: SiGithub },
                        { k: "telegram", label: "Telegram", Icon: SiTelegram },
                        { k: "discord", label: "Discord", Icon: SiDiscord },
                      ].map(({ k, label, Icon }) => (
                        <a
                          key={k}
                          href={m.links[k] || "#"}
                          aria-label={label}
                          className="grid size-10 place-items-center rounded-full border border-[var(--bd)] text-[var(--mu)] transition hover:border-[var(--pr)] hover:text-[var(--lav)]"
                        >
                          <Icon className="size-[18px]" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="relative min-h-[240px] w-[46%] flex-none bg-[linear-gradient(200deg,var(--gl),transparent_70%)] max-md:w-full">
                    <Image
                      src={m.photo}
                      alt={`پرتره‌ی ${m.name}`}
                      fill
                      sizes="(min-width: 768px) 250px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ═════════ WORKFLOW ═════════ */}
          <section className={sec}>
            <Header
              className="mb-12 max-w-[560px]"
              bar={false}
              eyebrow="روند کار ما"
              before="از ایده تا"
              accent="اجرا"
              text="ما در هر پروژه، با برنامه و دقت عمل می‌کنیم."
            />
            <ol className="relative flex gap-4 max-md:flex-col max-md:gap-7">
              <div
                aria-hidden
                className="absolute inset-x-[12.5%] top-[38px] border-t-2 border-dashed border-[var(--bd)] max-md:hidden"
              />
              {STEPS.map(({ label, Icon }, i) => (
                <li key={label} className="relative flex flex-1 flex-col items-center gap-3 text-center">
                  <div className="relative z-10 grid size-[76px] place-items-center rounded-full border border-[var(--bd)] bg-[var(--sf)] text-[var(--lav)] shadow-[0_0_0_8px_var(--bg)]">
                    <Icon className="size-[30px]" strokeWidth={1.7} />
                  </div>
                  <span className="font-[family-name:var(--font-grotesk)] text-xs text-[var(--mu)]">0{i + 1}</span>
                  <b className="font-bold">{label}</b>
                </li>
              ))}
            </ol>
          </section>

          {/* ═════════ CTA ═════════ */}
          <section id="contact" className={`${sec} pb-[72px]`}>
            <div
              className={`${card} relative flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_15%_100%,var(--gl),transparent_55%),var(--sf)] px-12 py-11 max-md:flex-col max-md:px-6 max-md:text-center`}
            >
              <svg
                aria-hidden
                viewBox="0 0 1200 160"
                preserveAspectRatio="none"
                className="absolute inset-x-0 bottom-0 h-[120px] w-full opacity-[0.18]"
                fill="var(--pr)"
              >
                <path d="M0 160V90l150-60 130 70 170-90 160 100 140-50 180 80 130-60 140 40V160z" />
              </svg>

              <div className="relative min-w-0 flex-1 basis-[360px]">
                <h2 className="mb-2 text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-normal">
                  برای همکاری یا پروژه‌ی جدید با ما در ارتباط باشید
                </h2>
                <p className="text-[var(--mu)]">ما همیشه به ایده‌های جدید علاقه‌مندیم.</p>
              </div>

              <div className="relative"><Logo size={44} tagline /></div>

              <Link href="/contact" className={`${btn} relative text-lg`}>
                تماس با ما <Send className="size-5" />
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

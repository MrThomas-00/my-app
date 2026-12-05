"use client";

import { useState } from "react";

const EMAIL = "hello@siryx.dev";
const TELEGRAM = "https://t.me/unkn0wn_name";
const BOT = "https://t.me/siryxbot";

function ArrowIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ContactMark({ type }) {
  if (type === "telegram") {
    return <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true"><path d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="m10.1 13.9 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
  }
  if (type === "bot") {
    return <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="4" stroke="currentColor" strokeWidth="1.6"/><path d="M12 3v4M9 13h.01M15 13h.01M9 17h6M2 12h2m16 0h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
  }
  return <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const channels = [
  { type: "email", label: "ایمیل", value: EMAIL, hint: "برای توضیحات و فایل‌های پروژه", href: `mailto:${EMAIL}` },
  { type: "telegram", label: "تلگرام", value: "@unkn0wn_name", hint: "برای گفت‌وگوی مستقیم", href: TELEGRAM },
  { type: "bot", label: "ربات SIRYX", value: "ثبت درخواست همکاری", hint: "برای شروع سریع‌تر", href: BOT },
];

export default function ContactPageContent() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const reply = String(data.get("reply") || "").trim();
    const service = String(data.get("service") || "مشاوره و ایده");
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`درخواست همکاری از طرف ${name}`);
    const body = encodeURIComponent(
      `سلام تیم SIRYX،\n\nنام: ${name}\nراه ارتباطی: ${reply}\nموضوع: ${service}\n\nتوضیحات:\n${message}`
    );
    setSent(true);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main dir="rtl" className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden px-5 pb-24 pt-36 text-[var(--color-text)] sm:px-8 sm:pt-40 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-70 [background-image:radial-gradient(circle,var(--color-dots-muted,var(--color-border))_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_50%_25%,black,transparent_72%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_17%,transparent),transparent_68%)] blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/75 px-4 py-2 text-[10px] tracking-[0.22em] text-[var(--color-muted)] shadow-sm">
            <span className="size-1.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_12px_var(--color-primary)]" />
            <span dir="ltr" className="font-michroma">SIRYX / CONTACT</span>
            <span className="h-3 w-px bg-[var(--color-border)]" />
            <span>شروع یک گفت‌وگو</span>
          </div>
          <h1 className="font-lalezar text-5xl leading-[1.3] sm:text-7xl">
            ایده‌ات رو <span className="text-[var(--color-primary)]">با ما</span> درمیون بذار
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[var(--color-muted)] sm:text-base sm:leading-9">
            برای شروع یک پروژه، مشورت درباره یک ایده یا حتی یک سؤال ساده، اینجاییم تا با هم صحبت کنیم.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 text-xs text-[var(--color-muted)]">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--color-primary)] opacity-40" /><span className="relative inline-flex size-2 rounded-full bg-[var(--color-primary)]" /></span>
            آماده بررسی درخواست‌های جدید
          </div>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.75fr)] lg:gap-10">
          <section className="relative overflow-hidden rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)]/75 p-5 shadow-[0_24px_80px_-48px_rgba(0,0,0,.55)] backdrop-blur-sm sm:p-8 lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 size-64 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_12%,transparent),transparent_70%)]" />
            <div className="relative mb-8 flex items-end justify-between gap-4 border-b border-[var(--color-border)] pb-6">
              <div>
                <span dir="ltr" className="font-michroma text-[9px] tracking-[0.22em] text-[var(--color-primary)]">LET&apos;S TALK</span>
                <h2 className="mt-3 font-lalezar text-3xl sm:text-4xl">از اینجا شروع کنیم</h2>
                <p className="mt-2 text-xs leading-6 text-[var(--color-muted)]">چندتا جزئیات کوتاه بنویس تا بهتر بشناسیمش.</p>
              </div>
              <span dir="ltr" className="hidden font-mono text-xs text-[var(--color-muted)] sm:block">01 — 03</span>
            </div>

            <form onSubmit={handleSubmit} className="relative space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold">نام شما</span>
                  <input name="name" required maxLength={80} placeholder="مثلاً علی" className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/75 px-4 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)]/65 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-glow)]" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-bold">راه ارتباطی</span>
                  <input name="reply" required maxLength={120} placeholder="ایمیل یا آیدی تلگرام" className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/75 px-4 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)]/65 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-glow)]" />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-xs font-bold">موضوع درخواست</span>
                <select name="service" defaultValue="طراحی و توسعه وب‌سایت" className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/75 px-4 text-sm text-[var(--color-text)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-glow)]">
                  <option>طراحی و توسعه وب‌سایت</option>
                  <option>طراحی رابط و تجربه کاربری</option>
                  <option>هویت بصری و برندینگ</option>
                  <option>همکاری یا مشاوره</option>
                  <option>سایر موارد</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-bold">درباره ایده یا پروژه</span>
                <textarea name="message" required minLength={10} maxLength={3000} rows={6} placeholder="هرچیزی که فکر می‌کنی لازمه بدونیم..." className="w-full resize-y rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/75 px-4 py-3 text-sm leading-7 text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)]/65 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-glow)]" />
              </label>

              <div className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-[10px] leading-6 text-[var(--color-muted)]">با ارسال فرم، برنامه ایمیل دستگاهت باز می‌شه تا پیام رو بررسی و ارسال کنی.</p>
                <button type="submit" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-[var(--color-primary)] px-6 text-sm font-bold text-[var(--color-on-primary)] shadow-[0_0_28px_var(--color-glow)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_32px_var(--color-glow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
                  <span>{sent ? "باز کردن دوباره ایمیل" : "ارسال درخواست"}</span>
                  <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </button>
              </div>
            </form>
          </section>

          <aside className="space-y-6">
            <section className="rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-secondary)]/65 p-6 sm:p-8">
              <span dir="ltr" className="font-michroma text-[9px] tracking-[0.2em] text-[var(--color-muted)]">DIRECT CHANNELS</span>
              <h2 className="mt-3 font-lalezar text-2xl">راه‌های ارتباطی</h2>
              <p className="mt-2 text-xs leading-7 text-[var(--color-muted)]">اگر فرم رو ترجیح نمی‌دی، مستقیم از یکی از این راه‌ها پیام بده.</p>
              <div className="mt-6 divide-y divide-[var(--color-border)]">
                {channels.map((item, index) => (
                  <a key={item.type} href={item.href} target={item.type === "email" ? undefined : "_blank"} rel={item.type === "email" ? undefined : "noopener noreferrer"} className="group flex items-center gap-4 py-5 first:pt-0 last:pb-0">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-primary)] transition group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-on-primary)]"><ContactMark type={item.type}/></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-sm font-bold">{item.label}<span dir="ltr" className="font-mono text-[9px] text-[var(--color-muted)]">0{index + 1}</span></span>
                      <span className="mt-1 block truncate text-xs text-[var(--color-muted)]">{item.hint}</span>
                      <span dir="ltr" className="mt-1 block truncate text-[11px] text-[var(--color-primary)]">{item.value}</span>
                    </span>
                    <ArrowIcon className="size-4 shrink-0 text-[var(--color-muted)] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-primary)]"/>
                  </a>
                ))}
              </div>
              <button type="button" onClick={copyEmail} className="mt-6 flex w-full items-center justify-between rounded-xl border border-[var(--color-border)] px-4 py-3 text-xs text-[var(--color-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-text)]">
                <span>{copied ? "ایمیل کپی شد" : "کپی آدرس ایمیل"}</span>
                <span dir="ltr" className="font-mono text-[11px] text-[var(--color-primary)]">{copied ? "COPIED ✓" : "COPY +"}</span>
              </button>
            </section>

            <section className="relative overflow-hidden rounded-[1.75rem] border border-[var(--color-border)] p-6 sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--color-glow),transparent_70%)]"/>
              <span dir="ltr" className="font-michroma text-[9px] tracking-[0.2em] text-[var(--color-primary)]">GOOD PROJECTS START WITH A TALK</span>
              <h3 className="mt-4 font-lalezar text-2xl leading-relaxed">لازم نیست همه‌چیز از اول مشخص باشه.</h3>
              <p className="mt-2 text-xs leading-7 text-[var(--color-muted)]">کافیه ایده‌ات رو مطرح کنی؛ قدم‌های بعدی رو با هم روشن می‌کنیم.</p>
              <div className="mt-6 flex items-center gap-2 text-[10px] text-[var(--color-muted)]"><span className="h-px w-8 bg-[var(--color-primary)]"/><span dir="ltr">SIRYX DIGITAL STUDIO</span></div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "@gravity-ui/icons";

// Swap any `img` for an Unsplash/Pexels link (see notes below)
const slides = [
  {
    img: "https://picsum.photos/seed/gold-office/1000/1100",
    alt: "Team working together in a modern office",
    tag: "For Admins",
    title: "See every taka, across every department.",
    text: "Total spending, department comparison and monthly trends in one live dashboard.",
    cta: { label: "Open Dashboard", href: "/admin" },
    chips: [
      { label: "Total spend", value: "৳ 4,82,000", pos: "top-4 left-4 md:-left-8" },
      { label: "Trend", value: "▲ 6.2% vs last month", pos: "bottom-6 right-4 md:-right-6" },
    ],
  },
  {
    img: "https://picsum.photos/seed/gold-manager/1000/1100",
    alt: "Manager reviewing bills on a laptop",
    tag: "For Managers",
    title: "Your department. Your bills. Nothing else.",
    text: "Add monthly bills in seconds and browse your full billing history with simple filters.",
    cta: { label: "Add Expense", href: "/add-expense" },
    chips: [
      { label: "Bills this month", value: "3 / 3 submitted", pos: "top-4 left-4 md:-left-8" },
      { label: "Category", value: "Electricity", pos: "bottom-6 right-4 md:-right-6" },
    ],
  },
  {
    img: "https://picsum.photos/seed/gold-budget/1000/1100",
    alt: "Analyst checking budget charts",
    tag: "Smart Alerts",
    title: "Catch overspending before it grows.",
    text: "Budget vs actual warnings and missing-bill reminders keep every team on track.",
    cta: { label: "See Alerts", href: "/admin" },
    chips: [
      { label: "Budget used", value: "92%", pos: "top-4 left-4 md:-left-8" },
      { label: "Missing bill", value: "HR · Software", pos: "bottom-6 right-4 md:-right-6" },
    ],
  },
];

const Banner = () => {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);

  const scrollToIndex = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const next = (i + slides.length) % slides.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  // Keep the dots in sync with native swipe
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  // Autoplay (pauses on touch/hover, hidden tab, or reduced motion)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => {
      if (!pausedRef.current && !document.hidden) {
        const el = trackRef.current;
        if (!el) return;
        const cur = Math.round(el.scrollLeft / el.clientWidth);
        scrollToIndex(cur + 1);
      }
    }, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="GOLD Associate highlights"
      className="relative overflow-hidden bg-[#fff6f6]"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
      onTouchStart={() => (pausedRef.current = true)}
      onTouchEnd={() => setTimeout(() => (pausedRef.current = false), 4000)}
    >
      {/* soft background shapes */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#e32026]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#e32026]/10 blur-3xl" />

      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <article
            key={s.title}
            aria-hidden={i !== index}
            className="w-full shrink-0 snap-center"
          >
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:gap-12 md:py-16">
              {/* Image side (first on mobile so it shows immediately) */}
              <div className="relative order-1 md:order-2">
                <div className="absolute -right-3 -top-3 hidden h-full w-full rotate-3 rounded-[2rem] bg-[#e32026] md:block" />
                <div className="relative h-56 overflow-hidden rounded-[1.5rem] shadow-xl sm:h-72 md:h-[440px] md:rounded-[2rem]">
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    quality={70}
                    className="object-cover"
                  />
                </div>

                {s.chips.map((c) => (
                  <div
                    key={c.label}
                    className={`absolute ${c.pos} rounded-xl border border-white/60 bg-white/90 px-3 py-2 shadow-lg backdrop-blur`}
                  >
                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-500">
                      {c.label}
                    </p>
                    <p className="text-sm font-bold text-gray-900">{c.value}</p>
                  </div>
                ))}
              </div>

              {/* Text side */}
              <div className="order-2 md:order-1">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e32026]/30 bg-white px-3 py-1 text-xs font-semibold text-[#e32026]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e32026]" />
                  {s.tag}
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-nunito)] text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                  {s.title}
                </h2>
                <p className="mt-4 max-w-md text-base text-gray-600">{s.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={s.cta.href}
                    tabIndex={i === index ? 0 : -1}
                    className="rounded-xl bg-[#e32026] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#e32026]/30 transition hover:bg-[#c71b21]"
                  >
                    {s.cta.label}
                  </Link>
                  <Link
                    href="/login"
                    tabIndex={i === index ? 0 : -1}
                    className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-[#e32026] hover:text-[#e32026]"
                  >
                    Login
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Controls */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pb-6 sm:px-6">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-[#e32026]" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            onClick={() => scrollToIndex(index - 1)}
            aria-label="Previous slide"
            className="rounded-full border border-gray-300 bg-white p-2 hover:border-[#e32026] hover:text-[#e32026]"
          >
            <ChevronLeft width={20} height={20} />
          </button>
          <button
            onClick={() => scrollToIndex(index + 1)}
            aria-label="Next slide"
            className="rounded-full border border-gray-300 bg-white p-2 hover:border-[#e32026] hover:text-[#e32026]"
          >
            <ChevronRight width={20} height={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Banner;
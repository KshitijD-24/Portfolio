"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ProjectMedia } from "@/types";

export type GalleryImage = ProjectMedia;

/**
 * Case-study gallery: the selected item large on the left, thumbnails stacked
 * on the right (a row underneath on small screens). Thumbnails or the arrow
 * buttons (bottom right) switch the main view. Real UI screens and videos are
 * shown inside a desktop mockup; long screens scroll inside it.
 */
export function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  const count = images.length;

  const go = useCallback((step: number) => setActive((i) => (i + step + count) % count), [count]);

  // ← / → switch images while the gallery is on screen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const kind = current.kind ?? "image";

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_150px] lg:gap-4">
      <div className="min-w-0">
      <figure className={cn("relative aspect-[16/10] [container-type:size] overflow-hidden rounded-md border border-mist/10 bg-[#0a1226]", current.presentation && "presentation-figure")}>
        {current.presentation ? (
          <ScreenPresentation key={current.src} item={current} />
        ) : kind === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element -- vector illustrations
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            width={1600}
            height={1000}
            className="gallery-fade h-full w-full object-contain"
          />
        ) : kind === "video" && current.bare ? (
          <div key={current.src} className="gallery-fade absolute inset-0 bg-[#03060d]">
            <MockupVideo item={current} />
          </div>
        ) : kind === "laptops" ? (
          <LaptopsMockup key={current.src} item={current} />
        ) : kind === "phones" ? (
          <PhonesMockup key={current.src} item={current} />
        ) : (
          <DesktopMockup key={current.src} label={current.alt} aspectRatio={current.screenAspectRatio}>
            {kind === "video" ? <MockupVideo item={current} /> : <MockupScreen item={current} />}
          </DesktopMockup>
        )}

        {!current.bare && !current.description && !current.presentation && (
        <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 hidden bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8 pr-32 font-display text-[0.7rem] tracking-[0.25em] text-mist/80 uppercase md:block">
          {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · {current.alt}
        </figcaption>
        )}

        {count > 1 && (
          <div className="absolute bottom-3 right-3 z-10 flex gap-2">
            <ArrowButton dir="prev" onClick={() => go(-1)} />
            <ArrowButton dir="next" onClick={() => go(1)} />
          </div>
        )}
      </figure>
      {current.description && !current.presentation && (
        <div className={cn("mt-4 border-l-2 border-orange/70 pl-4", current.presentation && "md:hidden")} aria-live="polite" aria-atomic="true">
          <p className="font-display text-xs tracking-[0.2em] text-orange uppercase">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · {current.alt}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-mist/80">{current.description}</p>
        </div>
      )}
      </div>

      <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-3 lg:overflow-visible" aria-label={`${title} images`}>
        {images.map((img, i) => (
          <li key={img.src} className="shrink-0">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${img.kind === "video" ? "video" : "image"} ${i + 1}: ${img.alt}`}
              aria-pressed={i === active}
              className={cn(
                "relative block w-24 sm:w-28 overflow-hidden rounded-sm border transition duration-300 lg:w-full",
                i === active ? "border-orange shadow-[0_0_0_1px_rgba(252,163,17,0.6),0_0_18px_rgba(252,163,17,0.25)]" : "border-mist/15 opacity-60 hover:opacity-100",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small thumbnails */}
              <img
                src={img.thumb ?? img.poster ?? img.src}
                alt=""
                width={160}
                height={100}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              {img.kind === "video" && (
                <span className="absolute inset-0 grid place-items-center bg-black/35">
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-orange/80 bg-black/60 text-orange">
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden><path d="M7 4.5v15l13-7.5z" /></svg>
                  </span>
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


/** A feature slide with a silver monitor and copy integrated into the composition. */
function ScreenPresentation({ item }: { item: ProjectMedia }) {
  const slide = item.presentation!;
  const centered = slide.layout === "center";
  return (
    <div className="screen-presentation gallery-fade absolute inset-0 overflow-hidden bg-[linear-gradient(145deg,#0b1b3a,#050c19_70%,#03070e)]" aria-label={item.alt + " presentation"} data-layout={slide.layout}>
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-[15%] top-[12%] h-[80cqh] w-[80cqh] rounded-full bg-blue-600/25 blur-[7cqw]" />
        <div className="absolute -right-[15%] -bottom-[40%] h-[90cqh] w-[90cqh] rounded-full bg-orange/25 blur-[8cqw]" />
        <div className="absolute left-[20%] top-[8%] h-[85cqh] w-[85cqh] rounded-full border border-white/[0.04]" />
        <div className="absolute left-[27%] top-[19%] h-[65cqh] w-[65cqh] rounded-full border border-orange/[0.07]" />
        <svg className="absolute right-[6%] top-[9%] h-[2cqw] w-[2cqw] text-white/40" viewBox="0 0 24 24" fill="currentColor"><path d="m12 0 2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>
        <svg className="absolute left-[8%] bottom-[12%] h-[2.4cqw] w-[2.4cqw] text-orange/60" viewBox="0 0 24 24" fill="currentColor"><path d="m12 0 2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>
      </div>
      <div className={cn("presentation-copy absolute z-10", centered ? "inset-x-[7%] top-[6%] text-center" : "left-[6%] top-[23%] w-[33%]")}>
        <p className="font-display text-[1cqw] tracking-[0.3em] text-orange uppercase">• {slide.eyebrow}</p>
        <h4 className={cn("mt-[1.7cqh] whitespace-pre-line font-display leading-[1.12] text-white uppercase", centered ? "text-[3.5cqw]" : "text-[4cqw]")}>{slide.headline}</h4>
        <p className={cn("presentation-description mt-[3cqh] text-[1.55cqw] leading-[1.6] text-[#a8b5cc]", centered && "sm:hidden")}>{item.description}</p>
      </div>
      <div className={cn("presentation-monitor absolute [perspective:1200px]", centered ? "left-[23%] top-[28%] w-[59%]" : "right-[5%] top-[20%] w-[55%]")}>
        <div className="relative" style={{ transform: centered ? undefined : "rotateY(-9deg) rotateZ(-2deg)", transformStyle: "preserve-3d" }}>
          <div className="rounded-[1cqw] bg-[linear-gradient(130deg,#e3e5e8,#838a94_50%,#d7dade)] p-[0.48cqw] shadow-[0_3cqw_5cqw_-2cqw_rgba(0,0,0,0.9)]">
            <div className="rounded-[0.7cqw] bg-[#05070a] p-[0.65cqw]">
              <div className="relative aspect-video overflow-hidden rounded-[0.15cqw] bg-white">
                <MockupScreen item={item} compact />
              </div>
            </div>
          </div>
          <div className="mx-auto h-[8cqh] w-[15%] bg-[linear-gradient(90deg,#6e7480,#c4c8cf_45%,#858c97)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" aria-hidden />
          <div className="mx-auto h-[1.2cqh] w-[38%] rounded-[0.4cqw] bg-[linear-gradient(#e1e3e7,#8a929e)] shadow-[0_1cqh_2cqh_rgba(0,0,0,0.4)]" aria-hidden />
        </div>
      </div>
      <div className={cn("presentation-callout absolute rounded-[1cqw] border border-white/[0.07] bg-[#0b162a]/95 px-[1.6cqw] py-[1.8cqh] shadow-xl", centered ? "left-[5%] top-[48%] max-w-[23%]" : "left-[29%] bottom-[14%] max-w-[34%]")}>
        <p className="text-[0.9cqw] tracking-[0.15em] text-[#91a1bb] uppercase">{slide.calloutLabel}</p>
        <p className="mt-[0.8cqh] font-semibold text-[1.55cqw] text-white">{slide.calloutValue}</p>
        <div className="mt-[1.5cqh] h-[0.4cqh] w-[70%] rounded-full bg-orange/70" aria-hidden />
      </div>
      {centered && <p className="presentation-summary absolute inset-x-[15%] bottom-[3.5%] text-center text-[1.4cqw] leading-[1.5] text-[#a8b5cc]">{item.description}</p>}
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous image" : "Next image"}
      className="gallery-arrow"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {dir === "prev" ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
      </svg>
    </button>
  );
}

/** Monitor-style desktop frame: browser chrome, a 16:10 screen, neck and base. */
function DesktopMockup({ children, label, aspectRatio = 1.6 }: { children: ReactNode; label: string; aspectRatio?: number }) {
  return (
    <div className="gallery-fade absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_40%,rgba(20,33,61,0.9),rgba(5,8,18,1)_70%)] pb-[1.5%] pt-[1.5%]">
      <div className="flex flex-col items-center" style={{ width: `min(92cqw, calc((100cqh - 6cqw - 26px) * ${aspectRatio}))` }}>
        <div className="w-full rounded-[10px] border border-white/10 bg-[#0c111c] p-[0.8%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(252,163,17,0.08)]">
          <div className="flex h-5 items-center gap-1.5 px-2 sm:h-6" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
            <span className="ml-3 hidden h-3.5 flex-1 truncate rounded-sm bg-white/5 px-2 text-[9px] leading-[14px] text-mist/40 sm:block">
              {label}
            </span>
          </div>
          <div className="relative w-full overflow-hidden rounded-[3px] bg-white" style={{ aspectRatio }}>{children}</div>
        </div>
        <div className="h-[clamp(8px,2.2cqw,18px)] w-[12%] bg-gradient-to-b from-[#1b2333] to-[#0d121d]" aria-hidden />
        <div className="h-[clamp(3px,0.7cqw,6px)] w-[28%] rounded-t-sm bg-[#1b2333] shadow-[0_6px_14px_rgba(0,0,0,0.6)]" aria-hidden />
      </div>
    </div>
  );
}

/** Two laptops side by side (the first in front, larger); each long screen scrolls inside its laptop. */
function LaptopsMockup({ item }: { item: ProjectMedia }) {
  const screens = item.screens ?? [{ src: item.src, label: item.alt }];
  const sizes = ["50cqw", "41cqw"];
  return (
    <div className="gallery-fade absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#0b1a3a_0%,#081226_45%,#04070f_100%)]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-[8%] top-[5%] h-[70cqh] w-[70cqh] rounded-full bg-[#2563eb] opacity-35 blur-[60px]" />
        <div className="absolute -right-[6%] bottom-[-10%] h-[60cqh] w-[60cqh] rounded-full bg-[#FCA311] opacity-20 blur-[70px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:6cqw_6cqw] [mask-image:radial-gradient(ellipse_at_50%_45%,#000_25%,transparent_75%)]" />
        <div className="absolute bottom-[14%] left-1/2 h-[10cqh] w-[90cqw] -translate-x-1/2 rounded-[50%] bg-black/50 blur-[24px]" />
        <svg className="absolute right-[7%] top-[9%] h-[4cqh] w-[4cqh] text-white/40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>
        <svg className="absolute bottom-[10%] left-[5%] h-[5cqh] w-[5cqh] text-[#FCA311]/50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>
      </div>
      <div className="absolute inset-x-0 bottom-[16%] flex items-end justify-center gap-[3cqw]">
        {screens.slice(0, 2).map((sc, i) => (
          <div key={sc.src} className="relative flex flex-col items-center" style={{ width: sizes[i] }}>
            {/* lid: silver edge, black bezel, camera notch, 16:10 screen */}
            <div className="w-[88%] rounded-t-[1.4cqw] bg-gradient-to-b from-[#c9ccd2] to-[#8d9099] p-[0.25cqw] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)]">
              <div className="relative rounded-t-[1.2cqw] bg-[#050505] px-[0.9cqw] pb-[0.9cqw] pt-[1.1cqw]">
                <span className="absolute left-1/2 top-[0.35cqw] h-[0.45cqw] w-[0.45cqw] -translate-x-1/2 rounded-full bg-[#1d2535]" aria-hidden />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.2cqw] bg-white">
                  <MockupScreen item={{ src: sc.src, alt: sc.label }} compact />
                </div>
              </div>
            </div>
            {/* base deck with the opening notch */}
            <div className="relative h-[1.3cqw] w-full rounded-b-[1.2cqw] rounded-t-[0.25cqw] bg-gradient-to-b from-[#e3e5e9] via-[#b4b7bd] to-[#7d8087] shadow-[0_14px_24px_-8px_rgba(0,0,0,0.85)]">
              <span className="absolute left-1/2 top-0 h-[0.45cqw] w-[14%] -translate-x-1/2 rounded-b-[0.5cqw] bg-[#8d9099]" aria-hidden />
            </div>
            <span className="mt-[2.2cqh] font-display text-[clamp(7px,1.15cqw,11px)] tracking-[0.2em] text-mist/60 uppercase">{sc.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Up to three phones side by side; each long screen scrolls inside its phone. */
function PhonesMockup({ item }: { item: ProjectMedia }) {
  const screens = item.screens ?? [{ src: item.src, label: item.alt }];
  return (
    <div className="gallery-fade absolute inset-0 flex items-start justify-center gap-[3cqw] overflow-hidden bg-[linear-gradient(160deg,#0b1a3a_0%,#081226_45%,#04070f_100%)] pt-[4cqh]">
      {/* backdrop: colour glows, a faint grid, orbit rings and soft accents behind the phones */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-[8%] top-[10%] h-[70cqh] w-[70cqh] rounded-full bg-[#2563eb] opacity-35 blur-[60px]" />
        <div className="absolute -right-[6%] bottom-[-10%] h-[60cqh] w-[60cqh] rounded-full bg-[#FCA311] opacity-20 blur-[70px]" />
        <div className="absolute left-1/2 top-[30%] h-[40cqh] w-[60cqw] -translate-x-1/2 rounded-full bg-[#60a5fa] opacity-15 blur-[50px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:6cqw_6cqw] [mask-image:radial-gradient(ellipse_at_50%_45%,#000_25%,transparent_75%)]" />
        <div className="absolute left-1/2 top-[44%] h-[120cqh] w-[120cqh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />
        <div className="absolute left-1/2 top-[44%] h-[86cqh] w-[86cqh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FCA311]/15" />
        <span className="absolute left-[9%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#FCA311] shadow-[0_0_12px_#FCA311]" />
        <span className="absolute right-[10%] top-[28%] h-1 w-1 rounded-full bg-[#93c5fd] shadow-[0_0_10px_#93c5fd]" />
        <span className="absolute bottom-[22%] left-[14%] h-1 w-1 rounded-full bg-white/70" />
        <span className="absolute right-[16%] bottom-[30%] h-1.5 w-1.5 rounded-full bg-[#60a5fa] shadow-[0_0_12px_#60a5fa]" />
        <svg className="absolute left-[6%] bottom-[14%] h-[5cqh] w-[5cqh] text-[#FCA311]/50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>
        <svg className="absolute right-[7%] top-[12%] h-[4cqh] w-[4cqh] text-white/40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>
      </div>
      {screens.map((sc) => (
        <div key={sc.src} className="relative flex flex-col items-center">
          {/* iPhone 16 Pro style frame: titanium band, black bezel, Dynamic Island, side buttons */}
          <div
            className="relative rounded-[6.4cqh] p-[0.42cqh] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.95),inset_0_0_0_1px_rgba(255,255,255,0.35)]"
            style={{
              height: "78cqh",
              aspectRatio: "439 / 911",
              background: "linear-gradient(140deg,#8e8c87 0%,#ecebe6 14%,#8a8884 30%,#d6d3cd 52%,#77756f 72%,#e2dfd9 88%,#9b9893 100%)",
            }}
          >
            <span className="absolute -left-[0.34cqh] top-[17%] h-[5%] w-[0.5cqh] rounded-sm bg-gradient-to-r from-[#6f6d69] via-[#d9d6d0] to-[#7a7873]" aria-hidden />
            <span className="absolute -left-[0.34cqh] top-[25%] h-[9%] w-[0.5cqh] rounded-sm bg-gradient-to-r from-[#6f6d69] via-[#d9d6d0] to-[#7a7873]" aria-hidden />
            <span className="absolute -left-[0.34cqh] top-[36%] h-[9%] w-[0.5cqh] rounded-sm bg-gradient-to-r from-[#6f6d69] via-[#d9d6d0] to-[#7a7873]" aria-hidden />
            <span className="absolute -right-[0.34cqh] top-[29%] h-[13%] w-[0.5cqh] rounded-sm bg-gradient-to-r from-[#7a7873] via-[#d9d6d0] to-[#6f6d69]" aria-hidden />
            <div className="h-full w-full rounded-[5.95cqh] bg-[#030303] p-[1.17cqh] shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.07)]">
              <div className="relative h-full w-full overflow-hidden rounded-[4.8cqh] bg-white">
                <MockupScreen item={{ src: sc.src, alt: sc.label }} compact />
                <span className="pointer-events-none absolute left-1/2 top-[1.28cqh] z-10 h-[2.9cqh] w-[29%] -translate-x-1/2 rounded-full bg-black" aria-hidden />
              </div>
            </div>
          </div>
          <span className="mt-[1.6cqh] font-display text-[clamp(7px,1.15cqw,11px)] tracking-[0.2em] text-mist/60 uppercase">{sc.label}</span>
        </div>
      ))}
    </div>
  );
}

/** A full-length UI screen; long screens scroll inside the monitor. */
function MockupScreen({ item, compact = false }: { item: ProjectMedia; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  const measure = () => {
    const el = ref.current;
    if (el) setScrollable(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
  };

  return (
    <div className="absolute inset-0">
      <div
        ref={ref}
        onScroll={measure}
        className="no-scrollbar absolute inset-0 overflow-y-auto overscroll-contain"
        tabIndex={0}
        aria-label={`${item.alt} — scroll to see the whole screen`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- full-length design screen */}
        <img src={item.src} alt={item.alt} onLoad={measure} className="block w-full" />
      </div>
      {scrollable && (
        <span
          className={cn(
            "pointer-events-none absolute inset-x-0 flex justify-center transition-opacity duration-700",
            compact ? "bottom-[5%]" : "bottom-3",
          )}
        >
          <button type="button" onClick={() => ref.current?.scrollBy({ top: ref.current.clientHeight * 0.8, behavior: "smooth" })} aria-label={`Scroll down: ${item.alt}`} className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-orange/60 bg-[#0a1226]/90 py-1.5 pl-3.5 pr-3 font-display text-[9px] leading-none text-orange uppercase shadow-[0_6px_16px_rgba(0,0,0,0.45)] backdrop-blur-sm hover:bg-[#14213d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange">
            {/* negative margin cancels the trailing letter-spacing so text and icon sit centred */}
            <span className="-mr-[0.25em] tracking-[0.25em]">Scroll down</span>
            <svg viewBox="0 0 24 24" className="scroll-nudge h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </span>
      )}
    </div>
  );
}

/** Walkthrough video, muted and looping, with a play/pause toggle. */
function MockupVideo({ item }: { item: ProjectMedia }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={item.alt}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute right-2 top-2 grid h-11 w-11 sm:h-7 sm:w-7 place-items-center rounded-full border border-orange/60 bg-[#0a1226]/80 text-orange transition hover:bg-[#0a1226]"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden><path d="M7 4.5v15l13-7.5z" /></svg>
        )}
      </button>
    </>
  );
}

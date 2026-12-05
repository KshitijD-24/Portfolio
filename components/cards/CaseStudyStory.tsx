"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useInView, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileWarning,
  CreditCard,
  Fingerprint,
  Gift,
  PiggyBank,
  Send,
  Landmark,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  MousePointerClick,
  PenTool,
  QrCode,
  ReceiptText,
  Smartphone,
  Sparkles,
  Search,
  ShoppingBag,
  PlayCircle,
  MapPin,
  Trophy,
  UserCog,
  UserPlus,
  Users,
  Wallet,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Project } from "@/types";

/** Seconds each card stays open before the stack moves on. */
const HOLD_S = 5.5;
const EASE = [0.22, 1, 0.36, 1] as const;

const FEATURE_ICONS: Record<string, LucideIcon> = {
  login: Fingerprint,
  list: ListChecks,
  collect: QrCode,
  receipt: ReceiptText,
  onboard: UserPlus,
  handover: Landmark,
  card: CreditCard,
  transfer: Send,
  rewards: Gift,
  deposit: PiggyBank,
  search: Search,
  shopping: ShoppingBag,
  video: PlayCircle,
  tracking: MapPin,
};

const TECH_ICONS: LucideIcon[] = [PenTool, Smartphone, Workflow, LayoutGrid, MousePointerClick];

interface StoryCard {
  key: string;
  title: string;
  icon: LucideIcon;
  meta: string;
  body: ReactNode;
}

/**
 * The case-study details (role, technologies, problem, solution, features, outcomes)
 * as an animated vertical card stack: one card open in the middle, the previous and
 * next ones collapsed into slim pills above and below. The stack advances on its own,
 * pauses on hover/focus or when off-screen, and the pills and arrows move it by hand.
 */
export function CaseStudyStory({ project }: { project: Project }) {
  const story = project.story!;
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const reduce = hydrated && prefersReducedMotion;
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);

  const cards: StoryCard[] = [
    {
      key: "role",
      title: "My Role",
      icon: UserCog,
      meta: story.role.org,
      body: <RoleBody lead={story.role.lead} steps={story.role.steps} reduce={reduce} />,
    },
    {
      key: "tech",
      title: "Technologies",
      icon: Wrench,
      meta: `${project.technologies.length} tools & methods`,
      body: <TechBody items={project.technologies} caption={story.techCaption} reduce={reduce} />,
    },
    {
      key: "problem",
      title: "The Problem",
      icon: AlertTriangle,
      meta: story.problem.meta ?? "In the field",
      body: <ProblemBody lead={story.problem.lead} points={story.problem.points} reduce={reduce} />,
    },
    {
      key: "solution",
      title: "The Solution",
      icon: Lightbulb,
      meta: story.solution.meta ?? "The approach",
      body: <SolutionBody {...story.solution} reduce={reduce} />,
    },
    {
      key: "features",
      title: "Key Features",
      icon: Sparkles,
      meta: `${story.features.length} core features`,
      body: <FeaturesBody items={story.features} reduce={reduce} />,
    },
    {
      key: "outcomes",
      title: "Outcomes",
      icon: Trophy,
      meta: "Design delivered",
      body: <OutcomesBody items={story.outcomes} reduce={reduce} />,
    },
  ];
  const n = cards.length;
  const geo = useGeometry(story.mobileCardHeight);
  const POSITIONS = positionsFor(geo);

  const go = useCallback((step: number) => setActive((a) => (a + step + n) % n), [n]);
  const playing = inView && !hovered && !reduce;

  return (
    <LazyMotion features={domAnimation}>
      <section className="mt-12" aria-label="Case study details" aria-roledescription="carousel">
        <div className="mx-auto w-full max-w-[760px]">
          <div
            ref={stageRef}
            className="relative"
            style={{ height: geo.stage }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
          >
            {cards.map((card, i) => {
              const rel = (i - active + n) % n;
              const pos = rel === 0 ? "open" : rel === 1 ? "next" : rel === n - 1 ? "prev" : rel <= n / 2 ? "below" : "above";
              const isOpen = pos === "open";
              const Icon = card.icon;
              return (
                <m.div
                  key={card.key}
                  className={cn("story-card absolute left-0 right-0 mx-auto", isOpen ? "z-20" : pos === "prev" || pos === "next" ? "z-10" : "z-0")}
                  initial={false}
                  animate={POSITIONS[pos]}
                  transition={{ duration: reduce ? 0 : 0.95, ease: EASE }}
                  aria-hidden={!isOpen && pos !== "prev" && pos !== "next"}
                >
                  <div
                    className={cn(
                      "hud hud-solid relative flex h-full w-full flex-col overflow-hidden",
                      isOpen ? "shadow-[0_30px_70px_-30px_rgba(252,163,17,0.35)]" : "",
                    )}
                    role={isOpen ? "group" : undefined}
                    aria-roledescription={isOpen ? "slide" : undefined}
                    aria-label={isOpen ? `${i + 1} of ${n}: ${card.title}` : undefined}
                  >
                    <button
                      type="button"
                      tabIndex={isOpen || pos === "prev" || pos === "next" ? 0 : -1}
                      onClick={() => !isOpen && setActive(i)}
                      className={cn(
                        "flex w-full shrink-0 items-center gap-3 text-left",
                        isOpen ? "cursor-default px-4 sm:px-6 pt-5" : "h-full px-5 hover:bg-white/[0.03]",
                      )}
                      aria-label={isOpen ? card.title : `Show ${card.title}`}
                    >
                      <span
                        className={cn(
                          "grid shrink-0 place-items-center rounded-md border transition-colors duration-500",
                          isOpen ? "size-9 border-orange/50 bg-orange/10 text-orange" : "size-7 border-mist/15 bg-white/[0.03] text-mist/70",
                        )}
                      >
                        <Icon className={isOpen ? "size-4.5" : "size-3.5"} aria-hidden />
                      </span>
                      <span className={cn("font-display uppercase tracking-[0.18em]", isOpen ? "text-sm text-white" : "text-[0.7rem] text-mist/80")}>
                        {card.title}
                      </span>
                      <span className={cn("ml-auto truncate font-display tracking-[0.15em] uppercase", isOpen ? "text-[0.65rem] text-orange/80" : "text-[0.6rem] text-mist/45")}>
                        {isOpen ? `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : card.meta}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <m.div
                          key="body"
                          className="story-body no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 sm:px-6 pb-6 pt-4"
                          initial={{ opacity: 0, y: reduce ? 0 : 14, filter: reduce ? "none" : "blur(6px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.25 } }}
                          transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.35, ease: EASE }}
                        >
                          <p className="mb-3 font-display text-[0.6rem] tracking-[0.25em] text-mist/45 uppercase">{card.meta}</p>
                          {card.body}
                        </m.div>
                      )}
                    </AnimatePresence>

                    {isOpen && !reduce && (
                      <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-white/5" aria-hidden>
                        <span
                          key={active}
                          className="story-progress block h-full bg-gradient-to-r from-orange/70 to-orange"
                          style={{ animationDuration: `${HOLD_S}s`, animationPlayState: playing ? "running" : "paused" }}
                          onAnimationEnd={() => go(1)}
                        />
                      </span>
                    )}
                  </div>
                </m.div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex gap-1.5" aria-hidden>
              {cards.map((c, i) => (
                <span key={c.key} className={cn("h-1 rounded-full transition-all duration-500", i === active ? "w-6 bg-orange" : "w-2 bg-mist/20")} />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" className="gallery-arrow" onClick={() => go(-1)} aria-label="Previous card">
                <ChevronUp className="size-4" aria-hidden />
              </button>
              <button type="button" className="gallery-arrow" onClick={() => go(1)} aria-label="Next card">
                <ChevronDown className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}

/** Stack geometry (px). Taller cards on phones, where text wraps more. */
function useGeometry(mobileCardHeight = 460) {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setSmall(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const pill = 50;
  const gap = 14;
  const card = small ? mobileCardHeight : 350;
  return { pill, gap, card, stage: pill * 2 + gap * 2 + card };
}

/** Where each card sits in the stack. */
function positionsFor({ pill, gap, card }: { pill: number; gap: number; card: number }) {
  const below = pill + gap * 2 + card;
  return {
    open: { top: pill + gap, height: card, width: "100%", opacity: 1, scale: 1 },
    prev: { top: 0, height: pill, width: "84%", opacity: 0.85, scale: 1 },
    next: { top: below, height: pill, width: "84%", opacity: 0.85, scale: 1 },
    above: { top: 0, height: pill, width: "70%", opacity: 0, scale: 0.94 },
    below: { top: below, height: pill, width: "70%", opacity: 0, scale: 0.94 },
  } as const;
}

/* ----------------------------- card bodies ----------------------------- */

const item = (reduce: boolean, i: number, from: { x?: number; y?: number; scale?: number } = { y: 10 }) => ({
  initial: reduce ? { opacity: 1 } : { opacity: 0, ...from },
  animate: { opacity: 1, x: 0, y: 0, scale: 1 },
  transition: { duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.55 + i * 0.12, ease: EASE },
});

function Lead({ children }: { children: ReactNode }) {
  return <p className="shrink-0 text-sm sm:text-base leading-relaxed text-mist/85">{children}</p>;
}

function RoleBody({ lead, steps, reduce }: { lead: string; steps: string[]; reduce: boolean }) {
  return (
    <>
      <Lead>{lead}</Lead>
      <div className="relative mt-auto pt-6">
        <div className="absolute left-[12.5%] right-[12.5%] top-[calc(1.5rem+11px)] h-px bg-white/10" aria-hidden />
        <m.div
          className="absolute left-[12.5%] top-[calc(1.5rem+11px)] h-px bg-gradient-to-r from-orange/40 to-orange"
          initial={{ width: reduce ? "75%" : "0%" }}
          animate={{ width: "75%" }}
          transition={{ duration: reduce ? 0 : 1.6, delay: reduce ? 0 : 0.6, ease: EASE }}
          aria-hidden
        />
        <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0,1fr))` }}>
          {steps.map((s, i) => (
            <m.li key={s} className="flex flex-col items-center gap-2 text-center" {...item(reduce, i, { y: 8 })}>
              <span className="grid size-[22px] place-items-center rounded-full border border-orange/60 bg-[#0a1226] font-display text-[0.55rem] text-orange shadow-[0_0_12px_rgba(252,163,17,0.35)]">
                {i + 1}
              </span>
              <span className="min-w-0 text-xs sm:text-sm leading-tight text-mist/80 [overflow-wrap:anywhere]">{s}</span>
            </m.li>
          ))}
        </ol>
      </div>
    </>
  );
}

function TechBody({ items, caption, reduce }: { items: string[]; caption: string; reduce: boolean }) {
  return (
    <>
      <ul className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((t, i) => {
          const Icon = TECH_ICONS[i % TECH_ICONS.length];
          return (
            <m.li
              key={t}
              className="flex flex-col justify-between gap-3 rounded-md border border-mist/10 bg-gradient-to-br from-white/[0.06] to-transparent p-3.5"
              {...item(reduce, i, { scale: 0.85 })}
            >
              <span className="grid size-8 place-items-center rounded-md bg-orange/10">
                <Icon className="size-4 text-orange" aria-hidden />
              </span>
              <span className="text-[0.95rem] leading-tight text-white/90">{t}</span>
            </m.li>
          );
        })}
      </ul>
      <m.p className="pt-3 text-sm text-mist/60" {...item(reduce, items.length)}>
        {caption}
      </m.p>
    </>
  );
}

function ProblemBody({ lead, points, reduce }: { lead: string; points: string[]; reduce: boolean }) {
  const icons = [FileWarning, Users, Wallet];
  return (
    <>
      <Lead>{lead}</Lead>
      <ul className="mt-auto space-y-2 pt-4">
        {points.map((p, i) => {
          const Icon = icons[i % icons.length];
          return (
            <m.li key={p} className="flex items-center gap-3 rounded-md border border-red-400/15 bg-red-500/[0.05] px-3.5 py-2.5" {...item(reduce, i, { x: -16 })}>
              <Icon className="size-4 shrink-0 text-red-300/80" aria-hidden />
              <span className="text-[0.95rem] text-mist/85">{p}</span>
            </m.li>
          );
        })}
      </ul>
    </>
  );
}

function SolutionBody({ lead, meterLabel, meterRight = "Daily target", meterValue = 85, ops, note, reduce }: { lead: string; meterLabel: string; meterRight?: string; meterValue?: number; ops: string[]; note: string; reduce: boolean }) {
  const opIcons = [QrCode, Send, CreditCard, PiggyBank];
  const icons2 = [QrCode, Wallet, UserPlus, Landmark];
  const shoppingIcons: Record<string, LucideIcon> = { "Browse products": ShoppingBag, "Explore Discover": Sparkles, "Review cart": ReceiptText, "Track order": MapPin, "Account overview": Wallet, "Prepare payroll": ClipboardList, "Review batch": ReceiptText, "Checker review": ListChecks, "Company lookup": Search, "Link accounts": Landmark, "Assign roles": UserCog, "Review setup": ListChecks };
  return (
    <>
      <Lead>{lead}</Lead>
      <div className="mt-auto space-y-3 pt-4">
        <div>
          <div className="mb-1.5 flex justify-between font-display text-[0.6rem] tracking-[0.2em] text-mist/55 uppercase">
            <span>{meterLabel}</span>
            <span className="text-orange/80">{meterRight}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <m.div
              className="h-full rounded-full bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-orange shadow-[0_0_14px_rgba(96,165,250,0.6)]"
              initial={{ width: reduce ? `${meterValue}%` : "0%" }}
              animate={{ width: `${meterValue}%` }}
              transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : 0.6, ease: EASE }}
            />
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {ops.map((o, i) => {
            const Icon = shoppingIcons[o] ?? (ops[0] === "Scan QR" ? icons2 : opIcons)[i % 4];
            return (
              <m.li
                key={o}
                className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/[0.07] px-3 py-1.5 text-sm text-white/90"
                {...item(reduce, i + 2, { scale: 0.85 })}
              >
                <Icon className="size-3.5 shrink-0 text-orange" aria-hidden />
                {o}
              </m.li>
            );
          })}
        </ul>
        <m.p className="text-sm text-mist/60" {...item(reduce, ops.length + 2)}>
          {note}
        </m.p>
      </div>
    </>
  );
}

function FeaturesBody({ items, reduce }: { items: { label: string; icon: string }[]; reduce: boolean }) {
  return (
    <ul className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3">
      {items.map((f, i) => {
        const Icon = FEATURE_ICONS[f.icon] ?? ClipboardList;
        return (
          <m.li
            key={f.label}
            className="flex flex-col justify-between gap-2 rounded-md border border-mist/10 bg-gradient-to-br from-white/[0.05] to-transparent p-3"
            {...item(reduce, i, { y: 14 })}
          >
            <Icon className="size-5 text-orange" aria-hidden />
            <span className="text-[0.9rem] leading-snug text-white/90">{f.label}</span>
          </m.li>
        );
      })}
    </ul>
  );
}

function OutcomesBody({ items, reduce }: { items: string[]; reduce: boolean }) {
  return (
    <ul className="flex flex-1 flex-col justify-center gap-3">
      {items.map((o, i) => (
        <m.li key={o} className="flex items-start gap-3" {...item(reduce, i, { x: 14 })}>
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/10">
            <svg viewBox="0 0 24 24" className="size-3.5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <m.path
                d="M5 12.5l4.5 4.5L19 7.5"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.8 + i * 0.2, ease: EASE }}
              />
            </svg>
          </span>
          <span className="text-base leading-relaxed text-mist/85">{o}</span>
        </m.li>
      ))}
    </ul>
  );
}

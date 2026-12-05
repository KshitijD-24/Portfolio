import { planets } from "@/data/planets";

/**
 * Pure HTML/CSS universe. Painted immediately by the server (good LCP),
 * shown while three.js loads, and kept as the full fallback when WebGL is
 * unavailable. With `interactive`, the planets become buttons.
 */
export function StaticUniverse({
  interactive = false,
  onSelect,
}: {
  interactive?: boolean;
  onSelect?: (id: (typeof planets)[number]["id"]) => void;
}) {
  return (
    <div className="hero-backdrop absolute inset-0 overflow-hidden" aria-hidden={!interactive}>
      <div className="css-stars-far absolute inset-0 opacity-70" />
      <div className="css-stars absolute inset-0 animate-twinkle opacity-80" />

      {/* the home solar system */}
      <div className="absolute left-1/2 top-[23%] sm:top-[42%] aspect-square w-[min(88vw,620px)] -translate-x-1/2 -translate-y-1/2 lg:left-[64%]">
        <div className="absolute inset-0 [transform:rotateX(62deg)] [transform-style:preserve-3d]">
          {planets.map((p) => {
            const size = (p.visual.orbitRadius / 350) * 100;
            return (
              <div
                key={p.id}
                className="absolute left-1/2 top-1/2 rounded-full border border-orange/25"
                style={{ width: `${size}%`, height: `${size}%`, transform: "translate(-50%,-50%)" }}
              />
            );
          })}
        </div>
        <div className="absolute left-1/2 top-1/2 size-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff1c9,#fca311_45%,#c2410c)] shadow-[0_0_60px_18px_rgba(252,163,17,0.35)]" />
        {planets.map((p) => {
          const r = (p.visual.orbitRadius / 350) * 50;
          const a = p.visual.angle;
          const x = 50 + Math.cos(a) * r;
          const y = 50 + Math.sin(a) * r * 0.47;
          const d = Math.max(8, p.visual.radius * 3.2);
          const [c0, c1, c2] = p.colors;
          const style = {
            left: `${x}%`,
            top: `${y}%`,
            width: d,
            height: d,
            background: `radial-gradient(circle at 30% 30%, ${c2}, ${c0} 50%, ${c1})`,
          };
          return interactive ? (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect?.(p.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full ring-orange/0 transition hover:scale-125 hover:ring-4 hover:ring-orange/40 focus-visible:scale-125"
              style={style}
              aria-label={`Planet ${p.order}, ${p.name}: ${p.chapter}`}
            >
              <span className="absolute -inset-3" aria-hidden />
            </button>
          ) : (
            <span key={p.id} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full" style={style} />
          );
        })}
      </div>
    </div>
  );
}

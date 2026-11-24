import type { MockupKind } from "@/types";

/**
 * Stylised, code-drawn product mockups (no screenshots required).
 * Replace with real screenshots via `screenshots` in data/projects.ts when you can share them.
 */
export function ProjectMockup({ kind, label, image }: { kind: MockupKind; label: string; image?: string }) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-mist/10 bg-[#0a1226]">
        {/* eslint-disable-next-line @next/next/no-img-element -- vector illustration, no optimisation needed */}
        <img
          src={image}
          alt={`Illustrative UI mockup of the ${label}`}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </div>
    );
  }
  return (
    <div role="img" aria-label={`Illustrative mockup of the ${label}`} className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-mist/10 bg-[linear-gradient(160deg,#14213d,#070b16)]">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_10%,rgba(252,163,17,0.18),transparent)]" />
      {kind === "mobile-app" || kind === "list-app" ? <Phone kind={kind} /> : <Desktop kind={kind} />}
    </div>
  );
}

function Bar({ w, className = "bg-mist/20" }: { w: string; className?: string }) {
  return <div className={`h-1.5 rounded-full ${className}`} style={{ width: w }} />;
}

function Desktop({ kind }: { kind: MockupKind }) {
  const core = kind === "data-table";
  return (
    <div className="absolute inset-[7%] flex overflow-hidden rounded-xl border border-mist/10 bg-black/40 shadow-2xl">
      <div className="flex w-[18%] flex-col gap-2 border-r border-mist/10 p-2.5">
        <div className="mb-2 size-3 rounded-full bg-orange" />
        {Array.from({ length: core ? 7 : 5 }).map((_, i) => (
          <Bar key={i} w={`${60 + ((i * 17) % 35)}%`} className={i === 1 ? "bg-orange/70" : "bg-mist/15"} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-3">
        <div className="flex items-center justify-between">
          <Bar w="30%" className="bg-mist/40" />
          <div className="size-3 rounded-full bg-mist/20" />
        </div>
        {core ? (
          <div className="grid flex-1 grid-cols-1 gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2 rounded-md bg-mist/5 px-2">
                <Bar w="18%" className="bg-mist/30" />
                <Bar w="26%" />
                <Bar w="14%" />
                <Bar w="10%" className={i % 3 === 0 ? "bg-orange/60" : "bg-mist/20"} />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg bg-mist/5 p-2">
                  <Bar w="50%" />
                  <div className={`mt-2 h-3 w-3/4 rounded ${i === 0 ? "bg-orange/70" : "bg-mist/30"}`} />
                </div>
              ))}
            </div>
            <div className="relative flex-1 rounded-lg bg-mist/5 p-2">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]" aria-hidden>
                <path d={kind === "dashboard" ? "M0,32 C15,28 25,12 40,18 S65,6 80,10 100,4 100,4" : "M0,30 L15,26 L30,28 L45,16 L60,20 L75,9 L100,12"} fill="none" stroke="#fca311" strokeWidth="1.2" />
                <path d="M0,36 C20,34 35,26 50,28 S80,20 100,22" fill="none" stroke="#e5e5e5" strokeOpacity="0.3" strokeWidth="0.8" />
              </svg>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Phone({ kind }: { kind: MockupKind }) {
  const agent = kind === "list-app";
  return (
    <div className="absolute left-1/2 top-[8%] h-[92%] w-[34%] -translate-x-1/2 rounded-[1.4rem] border border-mist/20 bg-black/60 p-2 shadow-2xl">
      <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-mist/30" />
      <div className="rounded-xl bg-[linear-gradient(135deg,#fca311,#c76f00)] p-2.5">
        <Bar w="40%" className="bg-black/30" />
        <div className="mt-2 h-3 w-2/3 rounded bg-black/40" />
      </div>
      <div className="mt-2 space-y-1.5">
        {Array.from({ length: agent ? 5 : 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg bg-mist/5 p-1.5">
            <div className={`size-3 shrink-0 rounded-full ${agent ? "bg-mist/25" : i === 0 ? "bg-orange/70" : "bg-mist/25"}`} />
            <div className="flex-1 space-y-1">
              <Bar w="70%" className="bg-mist/30" />
              <Bar w="40%" className="bg-mist/15" />
            </div>
            {agent && <div className="h-3 w-5 rounded bg-orange/60" />}
          </div>
        ))}
      </div>
    </div>
  );
}

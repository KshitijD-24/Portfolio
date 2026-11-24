import { ImageResponse } from "next/og";
import { profile, siteConfig } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card: navy space backdrop, orange orbits, name and roles. */
export default function OpengraphImage() {
  const orbits = [180, 260, 340, 420];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "radial-gradient(circle at 75% 50%, #14213d 0%, #000000 70%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {orbits.map((r) => (
          <div
            key={r}
            style={{
              position: "absolute",
              left: 900 - r,
              top: 315 - r * 0.42,
              width: r * 2,
              height: r * 0.84,
              borderRadius: "50%",
              border: "2px solid rgba(252,163,17,0.35)",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: 860,
            top: 275,
            width: 80,
            height: 80,
            borderRadius: 80,
            background: "radial-gradient(circle at 35% 35%, #fff1c9, #fca311 55%, #c2410c)",
            boxShadow: "0 0 80px 30px rgba(252,163,17,0.4)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 720 }}>
          <div style={{ fontSize: 22, letterSpacing: 8, color: "#fca311" }}>THIS IS MY UNIVERSE</div>
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 20, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ fontSize: 28, marginTop: 24, color: "#e5e5e5" }}>{profile.roles.join("  ·  ")}</div>
          <div style={{ fontSize: 22, marginTop: 36, color: "#a9adb6" }}>{siteConfig.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { TAGLINE } from "./seo";

export const OG_SIZE = { width: 1200, height: 630 };

/** Branded 1200×630 social-share card, generated at build time. */
export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#F4F6FA",
          background:
            "radial-gradient(circle at 15% 10%, rgba(37,99,235,0.55), transparent 55%), radial-gradient(circle at 90% 95%, rgba(182,255,51,0.28), transparent 50%), #07090E",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, letterSpacing: 6, color: "#B6FF33" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#B6FF33" }} />
          DIGITAL MARKETING · SEO · WEB · AI
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>
            <span>Veltrixs</span>
            <span style={{ color: "#22c55e" }}>Tech</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 44, color: "#CBD5E1" }}>{TAGLINE}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#94A3B8" }}>www.veltrixstech.com</div>
      </div>
    ),
    OG_SIZE
  );
}

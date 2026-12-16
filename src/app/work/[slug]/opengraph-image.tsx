import { ImageResponse } from "next/og";
import { findProject, LAB_PROJECTS } from "@/data/work";
export const alt = "VeltrixsTech interactive demonstration project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export function generateStaticParams() {
  return LAB_PROJECTS.map((p) => ({ slug: p.slug }));
}
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = findProject((await params).slug);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 70,
        background: "#0b100d",
        color: "#f1f3eb",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 20,
          color: p?.color ?? "#b6ff33",
        }}
      >
        <span>VELTRIXSTECH / PRODUCT LAB</span>
        <span>DEMONSTRATION PROJECT</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <span style={{ fontSize: 82, letterSpacing: -4 }}>
          {p?.name ?? "Product Lab"}
        </span>
        <span style={{ fontSize: 34, color: p?.color ?? "#b6ff33" }}>
          {p?.tagline ?? "Tomorrow’s possibilities. Built today."}
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 20, color: "#a3b099" }}>
        Interactive concepts. Real possibilities. → veltrixstech.com/work
      </div>
    </div>,
    size,
  );
}

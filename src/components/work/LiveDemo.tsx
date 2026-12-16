"use client";
import dynamic from "next/dynamic";
import type { LabProject } from "@/data/work";
const ProductDemo = dynamic(() => import("./ProductDemo"), {
  loading: () => (
    <div className="demo-panel" role="status">
      Loading interactive workspace…
    </div>
  ),
});
export function LiveDemo({ project }: { project: LabProject }) {
  return <ProductDemo project={project} />;
}

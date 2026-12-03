import React from "react";
import { BrandLogo } from "./BrandLogo";

/**
 * Pure-CSS preloader: it fades itself out (see .v8-preloader in globals.css),
 * so it can never block the page, needs no JS and adds no hydration cost.
 * Content stays in the DOM underneath, so SEO is unaffected.
 */
export function Preloader() {
  return (
    <div aria-hidden="true" className="v8-preloader">
      <div className="v8-preloader-inner">
        <BrandLogo variant="dark" size="md" />
        <span className="v8-preloader-bar" />
      </div>
    </div>
  );
}

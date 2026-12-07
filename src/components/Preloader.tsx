import React from "react";

const NAME = "VeltrixsTech";

/**
 * Pure-CSS preloader: it dismisses itself (see .v8-preloader in globals.css),
 * so it can never block the page, needs no JS and adds no hydration cost.
 * Letters rise in, then roll over (white -> lime) in a wave, then the screen lifts away.
 * Content stays in the DOM underneath, so SEO is unaffected.
 */
export function Preloader() {
  return (
    <div aria-hidden="true" className="v8-preloader">
      <div className="v8-preloader-inner">
        <div className="v8-pl-word">
          {NAME.split("").map((ch, i) => (
            <span key={i} className="v8-pl-letter" style={{ ["--i" as string]: i }}>
              <span className="v8-pl-rise">
                <span className="v8-pl-roll">
                  <span className="v8-pl-a">{ch}</span>
                  <span className="v8-pl-b">{ch}</span>
                </span>
              </span>
            </span>
          ))}
        </div>
        <span className="v8-preloader-tag">Engineering Innovation. Empowering Tomorrow.</span>
        <span className="v8-preloader-bar" />
      </div>
    </div>
  );
}

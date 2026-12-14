"use client";

import { getImageProps, type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { onNextSlide } from "./SlideCue";

export type HowSlide = {
  src: StaticImageData;
  phone: StaticImageData;
  alt: string;
};

// Keep in sync with --how-hold in globals.css (each slide's slow drift lasts exactly one hold).
const INTERVAL = 10000;

// The campaign photos behind "How it works". Each new photo is drawn across the old one by a soft diagonal sweep, like
// silk sliding off, from the models' side of the frame outwards, and drifts gently for as long as it stays; no blur,
// so it costs far less than the hero's transition. Only the photo on screen, the one leaving and the one up next
// are mounted. No visible controls; stands still with reduced motion.
export default function HowSlides({ slides, band = "how" }: { slides: HowSlide[]; band?: string }) {
  const [{ active, prev }, setState] = useState({ active: 0, prev: -1 });
  const [restarts, setRestarts] = useState(0); // bumped by the cue so the timer starts over from the new photo

  const advance = () =>
    setState((s) => ({
      active: (s.active + 1) % slides.length,
      prev: s.active,
    }));

  // the arrowhead in the corner (SlideCue): next photo, timer from scratch
  useEffect(() => onNextSlide(band, () => { advance(); setRestarts((n) => n + 1); }), [band, slides.length]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (
      slides.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const t = setInterval(() => {
      if (!document.hidden) advance();
    }, INTERVAL);
    return () => clearInterval(t);
  }, [slides.length, restarts]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = (active + 1) % slides.length;
  return (
    <div className="how-slides">
      {slides.map((s, i) => {
        const state =
          i === active
            ? prev < 0
              ? "is-active is-first"
              : "is-active is-entering"
            : i === prev
              ? "is-leaving"
              : "";
        const mounted = i === active || i === prev || i === next;
        return (
          <div
            key={i}
            className={`how-slide ${state}`}
            aria-hidden={i !== active}
          >
            {mounted && <HowPicture slide={s} />}
          </div>
        );
      })}
    </div>
  );
}

// The photo as a <picture>: the 4:3 phone cut below 600px, the wide photo above, both through Next's optimiser with
// srcset, blur placeholder and lazy loading (the section is far below the fold).
function HowPicture({ slide }: { slide: HowSlide }) {
  const common = {
    alt: slide.alt,
    fill: true as const,
    quality: 90,
    placeholder: "blur" as const,
    loading: "lazy" as const,
    className: "how-img",
  };
  const { props: phone } = getImageProps({
    ...common,
    placeholder: "empty", // only its srcset is used; the blur under the <picture> is the wide photo's
    src: slide.phone,
    sizes: "100vw",
  });
  const { props: wide } = getImageProps({
    ...common,
    src: slide.src,
    sizes: "100vw",
  });
  return (
    <picture>
      <source
        media="(max-width: 600px)"
        srcSet={phone.srcSet ?? phone.src} // no srcSet while the image optimiser is off (next.config.ts): the file itself
        sizes={phone.sizes}
      />
      <img {...wide} alt={slide.alt} />
    </picture>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function Intro() {
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function init() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          scrollTrigger: {
            trigger: scrollIndicatorRef.current,
            start: "top bottom",
            end: "+=200",
            scrub: true,
          },
          opacity: 0,
          y: 20,
          ease: "none",
        });
      }
    }
    init();
  }, []);

  return (
    <div className="intro h-[calc(100vh-3rem)] grid place-items-center text-center relative">
      <div id="item-intro" className="content content--intro grid place-items-center leading-[1.2] gap-4 -translate-x-[50px]">
        <div className="content__img-wrap">
          <div className="content__img content__img--1 relative overflow-hidden grid place-items-center">
            <div
              className="content__img-inner"
              style={{ backgroundImage: "url(/img/1.jpg)" }}
            />
          </div>
        </div>
      </div>
      <h1 className="intro__title grid place-items-center m-0 relative z-[100] -translate-x-[70px]">
        <span className="intro__title-pre text-[clamp(2rem,20vw,10rem)] text-[var(--color-title)] font-normal uppercase font-[AlphaLyrae,sans-serif]">
          Xtynct
        </span>
      </h1>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[200]"
      >
        <span className="font-[Tenon,sans-serif] text-[20px] uppercase tracking-[0.3em] text-white">
          Scroll down
        </span>
        <svg
          width="24"
          height="36"
          viewBox="0 0 16 24"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-bounce"
        >
          <line x1="8" y1="4" x2="8" y2="16" />
          <polyline points="2 10 8 16 14 10" />
        </svg>
      </div>
    </div>
  );
}

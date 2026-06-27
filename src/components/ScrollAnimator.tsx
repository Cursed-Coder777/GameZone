"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

import { preloadImages } from "@/lib/utils";
import {
  createAnimations,
  AnimationOptions,
} from "@/lib/animations";
import { InteractiveTilt } from "@/lib/interactive-tilt";

interface ItemConfig {
  id: string;
  animationProfile: keyof ReturnType<typeof createAnimations>;
  interactiveTilt?: boolean;
  options?: AnimationOptions;
}

const items: ItemConfig[] = [
  {
    id: "#item-1",
    animationProfile: "fx1",
    interactiveTilt: true,
    options: { perspective: 1000 },
  },
  {
    id: "#item-2",
    animationProfile: "fx2",
    interactiveTilt: true,
    options: {
      clipPaths: {
        step1: {
          initial: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          final: "polygon(40% 50%, 60% 50%, 80% 50%, 20% 50%)",
        },
        step2: {
          initial: "polygon(20% 50%, 80% 50%, 60% 50%, 40% 50%)",
          final: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        },
      },
      scrollTrigger: { start: "center bottom", end: "top top" },
      perspective: 500,
    },
  },
  {
    id: "#item-3",
    animationProfile: "fx3",
    options: {
      clipPaths: {
        step1: {
          initial: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          final: "polygon(50% 0%, 50% 50%, 50% 50%, 50% 100%)",
        },
        step2: {
          initial: "polygon(50% 50%, 50% 0%, 50% 100%, 50% 50%)",
          final: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        },
      },
      scrollTrigger: { start: "center center", end: "+=150%", pin: true },
      perspective: 400,
    },
  },
  {
    id: "#item-4",
    animationProfile: "fx4",
    interactiveTilt: true,
    options: {
      clipPaths: {
        step1: {
          initial: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          final: "polygon(40% 50%, 60% 50%, 80% 50%, 20% 50%)",
        },
        step2: {
          initial: "polygon(20% 50%, 80% 50%, 60% 50%, 40% 50%)",
          final: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        },
      },
      scrollTrigger: { start: "center bottom", end: "top top-=10%" },
      perspective: 500,
    },
  },
  {
    id: "#item-5",
    animationProfile: "fx5",
    interactiveTilt: true,
    options: {
      clipPaths: {
        step1: {
          initial:
            "polygon(50% 0%, 80% 10%, 100% 35%, 100% 70%, 80% 90%, 50% 100%, 20% 90%, 0% 70%, 0% 35%, 20% 10%)",
          final:
            "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)",
        },
        step2: {
          initial:
            "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)",
          final:
            "polygon(50% 0%, 80% 10%, 100% 35%, 100% 70%, 80% 90%, 50% 100%, 20% 90%, 0% 70%, 0% 35%, 20% 10%)",
        },
      },
      scrollTrigger: { start: "top bottom+=20%", end: "bottom top" },
      perspective: 500,
    },
  },
  {
    id: "#item-6",
    animationProfile: "fx6",
    interactiveTilt: true,
    options: {
      clipPaths: {
        step1: {
          initial: "polygon(50% 0%, 50% 50%, 50% 50%, 50% 100%)",
          final: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        },
      },
      scrollTrigger: { start: "center bottom", end: "+=80%" },
      perspective: 1000,
    },
  },
  {
    id: "#item-intro",
    animationProfile: "fxIntro",
    interactiveTilt: true,
    options: {
      scrollTrigger: { start: "clamp(top bottom)", end: "center top" },
      perspective: 1000,
    },
  },
];

export default function ScrollAnimator({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;

      const { gsap } = gsapModule;
      const { ScrollTrigger } = scrollTriggerModule;
      const anims = createAnimations(gsap, ScrollTrigger);

      await preloadImages(".content__img-inner");

      if (cancelled) return;

      setLoading(false);

      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });

      lenis.on("scroll", () => ScrollTrigger.update());

      const scrollFn = (time: number) => {
        lenis.raf(time);
        requestAnimationFrame(scrollFn);
      };
      requestAnimationFrame(scrollFn);

      lenisRef.current = lenis;

      items.forEach((item) => {
        const itemElement = document.querySelector<HTMLElement>(item.id);
        if (itemElement && item.animationProfile) {
          const animFn = anims[item.animationProfile];
          if (animFn) {
            animFn(itemElement, item.options);
          }
          if (item.interactiveTilt) {
            new InteractiveTilt(itemElement);
          }
        } else {
          console.warn(
            `Element with ID ${item.id} or its animation profile is not defined.`
          );
        }
      });
    }

    init();

    return () => {
      cancelled = true;
      lenisRef.current?.destroy();
    };
  }, []);

  return (
    <>
      <div
        className={`fixed inset-0 z-[1000] flex items-center justify-center bg-[var(--color-bg)] pointer-events-none transition-opacity duration-500${loading ? "" : " opacity-0"}`}
      >
        <div className="loader__dot" />
      </div>
      {children}
    </>
  );
}

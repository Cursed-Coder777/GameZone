import Splitting from "splitting";

export interface ClipPathStep {
  initial: string;
  final: string;
}

export interface ClipPaths {
  step1: ClipPathStep;
  step2?: ClipPathStep;
}

export interface ScrollTriggerCfg {
  trigger?: HTMLElement | string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean;
}

export interface AnimationOptions {
  clipPaths?: ClipPaths;
  scrollTrigger?: ScrollTriggerCfg;
  perspective?: number | false;
}

const setupAnimationDefaults = (
  itemElement: HTMLElement,
  options?: AnimationOptions
) => {
  const defaults: {
    clipPaths: ClipPaths;
    scrollTrigger: ScrollTriggerCfg;
    perspective: false | number;
  } = {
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
    scrollTrigger: {
      trigger: itemElement,
      start: "top 50%",
      end: "+=50%",
      scrub: true,
    },
    perspective: false,
  };

  if (options?.scrollTrigger) {
    defaults.scrollTrigger = { ...defaults.scrollTrigger, ...options.scrollTrigger };
  }

  return { ...defaults, ...options, scrollTrigger: defaults.scrollTrigger };
};

const prepareTextForAnimation = (itemElement: HTMLElement, gsap: any): HTMLElement[][] => {
  const textSpans = itemElement.querySelectorAll<HTMLElement>(
    ".content__text > span"
  );
  Splitting({ target: textSpans });
  const charsArray = Array.from(textSpans).map((span) =>
    Array.from(span.querySelectorAll<HTMLElement>(".char"))
  );
  charsArray.forEach((charArray) => {
    gsap.set(charArray, { opacity: 0 });
  });
  return charsArray;
};

export function createAnimations(gsap: any, ScrollTrigger: any) {
  gsap.registerPlugin(ScrollTrigger);

  const fx1 = (itemElement: HTMLElement, options?: AnimationOptions) => {
    const settings = setupAnimationDefaults(itemElement, options);
    const imageElement = itemElement.querySelector<HTMLElement>(".content__img")!;
    const innerElements = imageElement.querySelectorAll<HTMLElement>(".content__img-inner");
    const charsArray = prepareTextForAnimation(itemElement, gsap);

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      onStart: () => {
        if (settings.perspective) gsap.set(imageElement, { perspective: settings.perspective });
      },
      scrollTrigger: settings.scrollTrigger,
    })
      .fromTo(imageElement, {
        filter: "brightness(100%)",
        "clip-path": settings.clipPaths.step1.initial,
      }, {
        ease: "sine.in",
        filter: "brightness(800%)",
        "clip-path": settings.clipPaths.step1.final,
      }, 0)
      .to(innerElements[0], { ease: "sine.in", rotationY: -40, scale: 1.4 }, 0)
      .add(() => {
        innerElements[0].classList.toggle("content__img-inner--hidden");
        innerElements[1].classList.toggle("content__img-inner--hidden");
      })
      .to(imageElement, {
        startAt: { "clip-path": settings.clipPaths!.step2!.initial },
        "clip-path": settings.clipPaths!.step2!.final,
        filter: "brightness(100%)",
      })
      .to(innerElements[1], {
        startAt: { rotationY: 40, scale: 1.4 },
        rotationY: 0, scale: 1,
      }, "<")
      .addLabel("texts", "<-=0.3");

    charsArray.forEach((charArray, index) => {
      const d = index % 2 === 0 ? 1 : -1;
      tl.to(charArray, {
        startAt: { opacity: 1, scale: 0.2 },
        opacity: 1, scale: 1,
        yPercent: -d * 40,
        stagger: d * 0.04,
      }, "texts");
    });
    return tl;
  };

  const fx2 = (itemElement: HTMLElement, options?: AnimationOptions) => {
    const settings = setupAnimationDefaults(itemElement, options);
    const imageElement = itemElement.querySelector<HTMLElement>(".content__img")!;
    const innerElements = imageElement.querySelectorAll<HTMLElement>(".content__img-inner");
    const charsArray = prepareTextForAnimation(itemElement, gsap);

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      onStart: () => {
        if (settings.perspective) gsap.set([imageElement, itemElement], { perspective: settings.perspective });
      },
      scrollTrigger: settings.scrollTrigger,
    })
      .fromTo(imageElement, {
        filter: "brightness(100%) hue-rotate(0deg)",
        "clip-path": settings.clipPaths.step1.initial,
      }, {
        filter: "brightness(800%) hue-rotate(90deg)",
        "clip-path": settings.clipPaths.step1.final,
      }, 0)
      .to(innerElements[0], { rotationZ: -5, scaleX: 1.8 }, 0)
      .add(() => {
        innerElements[0].classList.toggle("content__img-inner--hidden");
        innerElements[1].classList.toggle("content__img-inner--hidden");
      })
      .to(imageElement, {
        startAt: { "clip-path": settings.clipPaths!.step2!.initial },
        "clip-path": settings.clipPaths!.step2!.final,
        filter: "brightness(100%) hue-rotate(0deg)",
      })
      .to(innerElements[1], {
        startAt: { rotationZ: 5, scaleX: 1.8 },
        rotationZ: 0, scaleX: 1,
      }, "<")
      .addLabel("texts", "<-=0.3");

    charsArray.forEach((charArray, index) => {
      charArray.sort(() => Math.random() - 0.5);
      const d = index % 2 === 0 ? 1 : -1;
      tl.to(charArray, { duration: 0.1, opacity: 1, stagger: d * 0.04 }, "texts");
    });
    return tl;
  };

  const fx3 = (itemElement: HTMLElement, options?: AnimationOptions) => {
    const settings = setupAnimationDefaults(itemElement, options);
    const imageElement = itemElement.querySelector<HTMLElement>(".content__img")!;
    const innerElements = imageElement.querySelectorAll<HTMLElement>(".content__img-inner");
    const text = itemElement.querySelector<HTMLElement>(".content__text");

    return gsap.timeline({
      defaults: { ease: "none" },
      onStart: () => {
        if (settings.perspective) gsap.set([imageElement, itemElement], { perspective: settings.perspective });
      },
      scrollTrigger: settings.scrollTrigger,
    })
      .fromTo(imageElement, {
        scale: 0.3,
        filter: "brightness(100%) contrast(100%)",
        "clip-path": settings.clipPaths.step1.initial,
      }, {
        ease: "sine", rotationX: -35, rotationY: 35,
        filter: "brightness(60%) contrast(400%)",
        scale: 0.7,
        "clip-path": settings.clipPaths.step1.final,
      }, 0)
      .to(innerElements[0], { ease: "sine", skewY: 10, scaleY: 1.2 }, 0)
      .add(() => {
        innerElements[0].classList.toggle("content__img-inner--hidden");
        innerElements[1].classList.toggle("content__img-inner--hidden");
      }, ">")
      .to(imageElement, {
        ease: "sine.in",
        startAt: { "clip-path": settings.clipPaths!.step2!.initial },
        "clip-path": settings.clipPaths!.step2!.final,
        filter: "brightness(100%) contrast(100%)",
        scale: 1, rotationX: 0, rotationY: 0,
      })
      .to(innerElements[1], {
        ease: "sine.in",
        startAt: { skewY: 10, scaleY: 2 },
        skewY: 0, scaleY: 1,
      }, "<")
      .fromTo(text!, { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0 }, ">")
      .to(imageElement, {
        ease: "sine",
        startAt: { filter: "brightness(100%) contrast(100%) opacity(100%)" },
        filter: "brightness(60%) contrast(400%) opacity(0%)",
        rotationX: 25, rotationY: 2, scale: 1.2,
      }, "<");
  };

  const fx4 = (itemElement: HTMLElement, options?: AnimationOptions) => {
    const settings = setupAnimationDefaults(itemElement, options);
    const imageElement = itemElement.querySelector<HTMLElement>(".content__img")!;
    const innerElements = imageElement.querySelectorAll<HTMLElement>(".content__img-inner");
    const charsArray = prepareTextForAnimation(itemElement, gsap);

    const tl = gsap.timeline({
      defaults: { ease: "power1.inOut" },
      onStart: () => {
        if (settings.perspective) gsap.set([imageElement, itemElement], { perspective: settings.perspective });
      },
      scrollTrigger: settings.scrollTrigger,
    })
      .fromTo(imageElement, {
        filter: "brightness(100%) grayscale(0%)",
        "clip-path": settings.clipPaths.step1.initial,
      }, {
        rotationZ: 90, scale: 0.6,
        filter: "brightness(800%) grayscale(100%)",
        "clip-path": settings.clipPaths.step1.final,
      }, 0)
      .to(innerElements[0], { rotationZ: -5, scaleX: 1.4 }, 0)
      .add(() => {
        innerElements[0].classList.toggle("content__img-inner--hidden");
        innerElements[1].classList.toggle("content__img-inner--hidden");
      })
      .to(imageElement, {
        startAt: { "clip-path": settings.clipPaths.step1.final, rotationZ: -90 },
        "clip-path": settings.clipPaths!.step2!.final,
        filter: "brightness(100%) grayscale(0%)",
        rotationZ: 0, scale: 1,
      })
      .to(innerElements[1], {
        startAt: { rotationZ: -350, scaleX: 1.4 },
        rotationZ: -360, scaleX: 1,
      }, "<")
      .addLabel("texts", "<-=0.3");

    charsArray.forEach((charArray, index) => {
      const d = index % 2 === 0 ? 1 : -1;
      tl.to(charArray, {
        startAt: { opacity: 1, scale: 0.2 },
        opacity: 1, scale: 1,
        yPercent: d * 400,
        stagger: d * 0.02,
      }, "texts");
    });
    return tl;
  };

  const fx5 = (itemElement: HTMLElement, options?: AnimationOptions) => {
    const settings = setupAnimationDefaults(itemElement, options);
    const imageElement = itemElement.querySelector<HTMLElement>(".content__img")!;
    const innerElements = imageElement.querySelectorAll<HTMLElement>(".content__img-inner");
    const charsArray = prepareTextForAnimation(itemElement, gsap);

    const tl = gsap.timeline({
      defaults: { ease: "back.out(1.5)" },
      onStart: () => {
        if (settings.perspective) gsap.set([imageElement, itemElement], { perspective: settings.perspective });
      },
      scrollTrigger: settings.scrollTrigger,
    })
      .fromTo(imageElement, {
        filter: "brightness(100%) saturate(100%)",
        "clip-path": settings.clipPaths.step1.initial,
      }, {
        ease: "back.in(1.5)", rotationZ: 90, scale: 0.6,
        filter: "brightness(300%) saturate(200%)",
        "clip-path": settings.clipPaths.step1.final,
      }, 0)
      .to(innerElements[0], { ease: "back.in(1.5)", scaleX: 1.4 }, 0)
      .add(() => {
        innerElements[0].classList.toggle("content__img-inner--hidden");
        innerElements[1].classList.toggle("content__img-inner--hidden");
      })
      .to(imageElement, {
        startAt: { "clip-path": settings.clipPaths.step1.final, rotationZ: -90 },
        "clip-path": settings.clipPaths!.step2!.final,
        filter: "brightness(100%) saturate(100%)",
        rotationZ: 0, scale: 1,
      })
      .to(innerElements[1], { startAt: { scaleX: 1.4 }, scaleX: 1 }, "<")
      .addLabel("texts", "<-=0.3");

    charsArray.forEach((charArray, index) => {
      charArray.sort(() => Math.random() - 0.5);
      const d = index % 2 === 0 ? 1 : -1;
      tl.fromTo(charArray, {
        opacity: 1,
        transformOrigin: `50% ${d < 0 ? 100 : 0}%`,
        scaleY: 0,
      }, { duration: 0.1, ease: "none", scaleY: 1, stagger: d * 0.02 }, "texts");
    });
    return tl;
  };

  const fx6 = (itemElement: HTMLElement, options?: AnimationOptions) => {
    const settings = setupAnimationDefaults(itemElement, options);
    const imageElement = itemElement.querySelector<HTMLElement>(".content__img")!;
    const inner = imageElement.querySelector<HTMLElement>(".content__img-inner")!;
    const charsArray = prepareTextForAnimation(itemElement, gsap);

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onStart: () => {
        if (settings.perspective) gsap.set(imageElement, { perspective: settings.perspective });
      },
      scrollTrigger: settings.scrollTrigger,
    })
      .fromTo(imageElement, {
        scale: 0.2,
        filter: "brightness(50%)",
        "clip-path": settings.clipPaths.step1.initial,
        transformOrigin: "75% 50%",
      }, {
        scale: 1,
        filter: "brightness(100%)",
        "clip-path": settings.clipPaths.step1.final,
      }, 0)
      .fromTo(inner, { rotationY: 40, scale: 2 }, { rotationY: 0, scale: 1 }, 0);

    charsArray.forEach((charArray, index) => {
      const d = index % 2 === 0 ? 1 : -1;
      tl.fromTo(charArray, { opacity: 0, scale: 1.2 }, {
        opacity: 1, scale: 1,
        yPercent: d * 100,
        stagger: d * -0.02,
      }, 0);
    });
    return tl;
  };

  const fxIntro = (itemElement: HTMLElement, options?: AnimationOptions) => {
    const settings = setupAnimationDefaults(itemElement, options);
    const imageElement = itemElement.querySelector<HTMLElement>(".content__img")!;
    const inner = imageElement.querySelector<HTMLElement>(".content__img-inner")!;

    return gsap.timeline({
      defaults: { ease: "none" },
      onStart: () => {
        if (settings.perspective) gsap.set(imageElement, { perspective: settings.perspective });
      },
      scrollTrigger: settings.scrollTrigger,
    })
      .fromTo(imageElement, {
        scale: 1, xPercent: 0,
        filter: "brightness(100%)",
        "clip-path": settings.clipPaths.step1.initial,
      }, {
        scale: 0.5, xPercent: -50,
        "clip-path": settings.clipPaths.step1.final,
        filter: "brightness(500%)",
      }, 0)
      .to(inner, { rotationY: -40, scale: 1.4 }, 0)
      .to(imageElement, {
        startAt: { "clip-path": settings.clipPaths!.step2!.initial },
        scale: 0, xPercent: -100,
        "clip-path": settings.clipPaths!.step2!.final,
        filter: "brightness(100%)",
      })
      .to(inner, { startAt: { rotationY: 40 }, rotationY: 0, scale: 1 }, "<");
  };

  return { fx1, fx2, fx3, fx4, fx5, fx6, fxIntro };
}

export type AnimationFunction = ReturnType<typeof createAnimations>[keyof ReturnType<typeof createAnimations>];

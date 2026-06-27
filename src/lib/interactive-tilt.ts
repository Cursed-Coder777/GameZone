import { calcWinsize, getCursorPos, lerp, map } from "./utils";

let winsize = { width: 0, height: 0 };
let cursor = { x: 0, y: 0 };
let initialized = false;

function ensureInit() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  winsize = calcWinsize();
  cursor = { x: winsize.width / 2, y: winsize.height / 2 };
  window.addEventListener("resize", () => (winsize = calcWinsize()));
  window.addEventListener("mousemove", (ev) => (cursor = getCursorPos(ev)));
}

interface TiltValues {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rz: number;
}

interface TiltOptions {
  perspective?: number;
  valuesFromTo?: {
    x: [number, number];
    y: [number, number];
    rx: [number, number];
    ry: [number, number];
    rz: [number, number];
  };
  amt?: number;
}

export class InteractiveTilt {
  DOM = {
    el: null as HTMLElement | null,
    wrapEl: null as HTMLElement | null,
  };

  defaults: TiltOptions = {
    perspective: 800,
    valuesFromTo: {
      x: [-35, 35],
      y: [-35, 35],
      rx: [-18, 18],
      ry: [-10, 10],
      rz: [-4, 4],
    },
    amt: 0.1,
  };

  options: TiltOptions;

  imgTransforms: TiltValues = {
    x: 0,
    y: 0,
    rx: 0,
    ry: 0,
    rz: 0,
  };

  constructor(DOM_el: HTMLElement, options?: TiltOptions) {
    ensureInit();
    this.DOM.el = DOM_el;
    this.DOM.wrapEl = DOM_el.querySelector(".content__img-wrap");
    this.options = { ...this.defaults, ...options };

    if (this.options.perspective) {
      this.DOM.el.style.perspective = `${this.options.perspective}px`;
    }

    requestAnimationFrame(() => this.render());
  }

  render() {
    const vals = this.options.valuesFromTo!;
    const amt = this.options.amt!;

    this.imgTransforms.x = lerp(
      this.imgTransforms.x,
      map(cursor.x, 0, winsize.width, vals.x[0], vals.x[1]),
      amt
    );
    this.imgTransforms.y = lerp(
      this.imgTransforms.y,
      map(cursor.y, 0, winsize.height, vals.y[0], vals.y[1]),
      amt
    );
    this.imgTransforms.rz = lerp(
      this.imgTransforms.rz,
      map(cursor.x, 0, winsize.width, vals.rz[0], vals.rz[1]),
      amt
    );

    this.imgTransforms.rx = !this.options.perspective
      ? 0
      : lerp(
          this.imgTransforms.rx,
          map(cursor.y, 0, winsize.height, vals.rx[0], vals.rx[1]),
          amt
        );
    this.imgTransforms.ry = !this.options.perspective
      ? 0
      : lerp(
          this.imgTransforms.ry,
          map(cursor.x, 0, winsize.width, vals.ry[0], vals.ry[1]),
          amt
        );

    if (this.DOM.wrapEl) {
      this.DOM.wrapEl.style.transform = `translateX(${this.imgTransforms.x}px) translateY(${this.imgTransforms.y}px) rotateX(${this.imgTransforms.rx}deg) rotateY(${this.imgTransforms.ry}deg) rotateZ(${this.imgTransforms.rz}deg)`;
    }

    requestAnimationFrame(() => this.render());
  }
}

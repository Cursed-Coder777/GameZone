import imagesLoaded from "imagesloaded";

export const preloadImages = (selector: string = "img"): Promise<void> => {
  return new Promise((resolve) => {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) {
      resolve();
      return;
    }
    imagesLoaded(elements, { background: true }, () => resolve());
  });
};

export const lerp = (a: number, b: number, n: number): number =>
  (1 - n) * a + n * b;

export const getCursorPos = (ev: MouseEvent) => {
  return { x: ev.clientX, y: ev.clientY };
};

export const map = (
  x: number,
  a: number,
  b: number,
  c: number,
  d: number
): number => ((x - a) * (d - c)) / (b - a) + c;

export const calcWinsize = () => {
  return { width: window.innerWidth, height: window.innerHeight };
};

declare module "splitting" {
  interface SplittingResult {
    el: HTMLElement;
    chars: HTMLElement[];
    words: HTMLElement[];
    lines: HTMLElement[];
  }

  interface SplittingOptions {
    target?: HTMLElement | HTMLElement[] | NodeList;
  }

  function Splitting(options?: SplittingOptions): SplittingResult[];

  export default Splitting;
}

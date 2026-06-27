export default function Frame() {
  return (
    <div className="frame relative w-full p-4 grid grid-cols-1 gap-2 justify-items-start self-start justify-self-start pointer-events-none items-center">
      <h1 className="frame__title m-0 text-inherit font-inherit">
        On-Scroll Shape Morph
      </h1>
      <a
        className="frame__back whitespace-nowrap overflow-hidden relative"
        href="https://tympanus.net/codrops/?p=74333"
        target="_blank"
        rel="noopener noreferrer"
      >
        Back to the article
      </a>
      <a
        className="frame__prev whitespace-nowrap overflow-hidden relative"
        href="https://tympanus.net/Development/PixelGooeyTooltip"
        target="_blank"
        rel="noopener noreferrer"
      >
        Previous demo
      </a>
    </div>
  );
}

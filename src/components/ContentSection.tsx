interface ContentImage {
  src: string;
}

interface ContentSectionProps {
  id: string;
  imgClass: string;
  images: ContentImage[];
  text: {
    lines: { text: string; splitting?: boolean }[];
    tiny?: string;
  };
  textClass?: string;
  textLarge?: boolean;
}

export default function ContentSection({
  id,
  imgClass,
  images,
  text,
  textClass = "",
  textLarge = false,
}: ContentSectionProps) {
  const isCenter = textClass.includes("content__text--center");
  const isLeft = textClass.includes("content__text--left");

  const twModifiers = isCenter
    ? "text-center self-stretch justify-between"
    : isLeft
      ? "justify-self-start p-12 self-center"
      : "";

  return (
    <div
      id={id}
      className="content grid place-items-center leading-[1.2] gap-4 flex-none"
    >
      <div className="content__img-wrap">
        <div
          className={`content__img ${imgClass} relative overflow-hidden grid place-items-center`}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className={`content__img-inner ${i > 0 ? "content__img-inner--hidden" : ""}`}
              style={{ backgroundImage: `url(${img.src})` }}
            />
          ))}
        </div>
      </div>
      <p
        className={`content__text ${textClass} ${textLarge ? "content__text--large" : ""} flex flex-col gap-0 ${twModifiers}`}
      >
        {text.lines.map((line, i) =>
          line.splitting ? (
            <span key={i} data-splitting>
              {line.text}
            </span>
          ) : (
            <span key={i}>{line.text}</span>
          )
        )}
        {text.tiny && (
          <span className="content__text-tiny normal-case text-2xl font-light max-w-[400px] leading-[1.2] mt-[10vh]">
            {text.tiny}
          </span>
        )}
      </p>
    </div>
  );
}

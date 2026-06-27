interface ContentImage {
  src: string;
  hiddenSrc?: string;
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
  return (
    <div id={id} className="content">
      <div className="content__img-wrap">
        <div className={`content__img ${imgClass}`}>
          {images.map((img, i) => (
            <div
              key={i}
              className={`content__img-inner${i > 0 ? " content__img-inner--hidden" : ""}`}
              style={{ backgroundImage: `url(${img.src})` }}
            />
          ))}
        </div>
      </div>
      <p
        className={`content__text ${textClass} ${textLarge ? "content__text--large" : ""}`}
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
          <span className="content__text-tiny">{text.tiny}</span>
        )}
      </p>
    </div>
  );
}

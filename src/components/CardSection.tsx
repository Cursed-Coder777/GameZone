const cards = [
  {
    href: "https://tympanus.net/Development/OnScrollColumnsRows/",
    image:
      "https://tympanus.net/codrops/wp-content/uploads/2023/08/OnScrollColumns.jpg",
    title: "On-Scroll Column & Row Animations",
  },
  {
    href: "http://tympanus.net/Development/Scroll3DGrid/",
    image:
      "https://tympanus.net/codrops/wp-content/uploads/2023/08/onscroll3dgrid.jpg",
    title: "On-Scroll Perspective Grid Animations",
  },
  {
    href: "http://tympanus.net/Development/OnScrollFilter/",
    image:
      "https://tympanus.net/codrops/wp-content/uploads/2023/07/onscrollfilter_feat-2.jpg",
    title: "On-Scroll SVG Filter Effect",
  },
];

export default function CardSection() {
  return (
    <div className="content grid place-items-center leading-tight gap-4 flex-none">
      <h2 className="content__title">
        More you might like
      </h2>
      <div className="card-wrap mt-[5vh] grid gap-8 grid-flow-row grid-cols-[250px]">
        {cards.map((card, i) => (
          <div key={i} className="card">
            <a
              href={card.href}
              className="card__image block rounded-[7px] bg-cover bg-center w-full h-auto aspect-[4/3]"
              style={{ backgroundImage: `url(${card.image})` }}
              target="_blank"
              rel="noopener noreferrer"
            />
            <p className="card__title font-normal text-2xl">
              <a
                href={card.href}
                className="text-[var(--color-text)]"
                target="_blank"
                rel="noopener noreferrer"
              >
                {card.title}
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

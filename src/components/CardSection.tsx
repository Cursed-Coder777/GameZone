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
    <div className="content">
      <h2 className="content__title">More you might like</h2>
      <div className="card-wrap">
        {cards.map((card, i) => (
          <div key={i} className="card">
            <a
              href={card.href}
              className="card__image"
              style={{ backgroundImage: `url(${card.image})` }}
              target="_blank"
              rel="noopener noreferrer"
            />
            <p className="card__title">
              <a
                href={card.href}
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

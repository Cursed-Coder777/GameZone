export default function Intro() {
  return (
    <div className="intro">
      <div id="item-intro" className="content content--intro">
        <div className="content__img-wrap">
          <div className="content__img content__img--1">
            <div
              className="content__img-inner"
              style={{ backgroundImage: "url(/img/1.jpg)" }}
            />
          </div>
        </div>
      </div>
      <h1 className="intro__title">
        <span className="intro__title-pre">Xtynct</span>
      </h1>
      <span className="intro__info">
        Scroll moderately for a better animation experience.
      </span>
    </div>
  );
}

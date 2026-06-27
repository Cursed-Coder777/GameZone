export default function Intro() {
  return (
    <div className="intro h-[calc(100vh-3rem)] grid place-items-center text-center ">
      <div id="item-intro" className="content content--intro grid place-items-center leading-[1.2] gap-4 -translate-x-[50px]">
        <div className="content__img-wrap">
          <div className="content__img content__img--1 relative overflow-hidden grid place-items-center">
            <div
              className="content__img-inner"
              style={{ backgroundImage: "url(/img/1.jpg)" }}
            />
          </div>
        </div>
      </div>
      <h1 className="intro__title grid place-items-center m-0 relative z-[100] -translate-x-[70px]">
        <span className="intro__title-pre text-[clamp(2rem,20vw,10rem)] text-[var(--color-title)] font-normal uppercase font-[AlphaLyrae,sans-serif]">
          Xtynct
        </span>
      </h1>

    </div>
  );
}

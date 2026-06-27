import Frame from "@/components/Frame";
import Intro from "@/components/Intro";
import ContentSection from "@/components/ContentSection";
import CardSection from "@/components/CardSection";
import PageShell from "@/components/PageShell";

export default function Home() {
  return (
    <PageShell>
      <main>
        <Frame />
        <Intro />
        <div className="content-wrap">
          <ContentSection
            id="item-1"
            imgClass="content__img--1"
            images={[
              { src: "/img/4.jpg" },
              { src: "/img/3.jpg" },
            ]}
            text={{
              lines: [
                { text: "Obey the silence", splitting: true },
                { text: "Rebel in shadows", splitting: true },
              ],
            }}
            textClass="content__text--center content__text--large"
          />
          <ContentSection
            id="item-2"
            imgClass="content__img--1"
            images={[
              { src: "/img/5.jpg" },
              { src: "/img/6.jpg" },
            ]}
            text={{
              lines: [
                { text: "From Thrones to Chains" },
                { text: "Surrender of Sovereignty" },
              ],
            }}
            textClass="content__text--left"
          />
          <ContentSection
            id="item-3"
            imgClass="content__img--2"
            images={[
              { src: "/img/7.jpg" },
              { src: "/img/8.jpg" },
            ]}
            text={{
              lines: [
                { text: "You make me dream" },
                { text: "Your dreams" },
              ],
              tiny: "Do you ever dream of a dream so real it makes you question reality? What is reality? Do you question it? Turn off the light switch. Does it turn off? Question right now: is it a dream? You always wake up once you realize it's a dream. So, don't wake up. Realize it's a dream. That's how you enter the real world.",
            }}
            textClass="content__text--left"
          />
          <ContentSection
            id="item-4"
            imgClass="content__img--4"
            images={[
              { src: "/img/9.jpg" },
              { src: "/img/10.jpg" },
            ]}
            text={{
              lines: [
                { text: "Your Willingness is" },
                { text: "Collective Triumph" },
              ],
            }}
            textClass="content__text--center"
          />
          <ContentSection
            id="item-5"
            imgClass="content__img--5"
            images={[
              { src: "/img/16.jpg" },
              { src: "/img/15.jpg" },
            ]}
            text={{
              lines: [
                { text: "Controlling my feelings" },
                { text: "for too long" },
              ],
            }}
            textClass="content__text--left"
          />
          <ContentSection
            id="item-6"
            imgClass="content__img--6"
            images={[
              { src: "/img/17.jpg" },
            ]}
            text={{
              lines: [
                { text: "You were never truly loved" },
                { text: "You have only been betrayed" },
              ],
            }}
            textClass="content__text--center"
          />
        </div>
        <CardSection />
        <p className="credits">
          Made by{" "}
          <a
            href="https://twitter.com/codrops"
            target="_blank"
            rel="noopener noreferrer"
          >
            @codrops
          </a>
        </p>
      </main>
    </PageShell>
  );
}

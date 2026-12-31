import React from "react";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import { pageMeta } from "@/helpers/seo";
//components
import DeliveryBand from "@/components/DeliveryBand";
import PageHead from "@/components/PageHead";
import SectionTitle from "@/components/SectionTitle";
//img
import HeadImg from "@/assets/img/gallery/gallery-7.jpg";
import About1Img from "@/assets/img/home/about-1.jpg";
import About2Img from "@/assets/img/home/about-2.png";
import About3Img from "@/assets/img/home/about-3.png";

export const metadata = pageMeta("Про нас", "/about");

const About = () => (
  <main>
    <PageHead
      subtitle="About us"
      title="Смакуйте найкраще разом з нами"
      img={HeadImg}
    />

    <section className="section">
      <div className="container grid grid-cols-2 items-center gap-16 lg:gap-10 md:grid-cols-1">
        <Reveal effect="left" className="grid grid-cols-2 gap-4">
          <Image
            className="col-span-2 w-full h-[330px] rounded-3xl object-cover sm:h-[230px]"
            src={About1Img}
            alt="Настільний футбол"
            placeholder="blur"
            sizes="(max-width: 768px) 100vw, 600px"
          />
          <Image
            className="w-full h-[220px] rounded-3xl object-cover sm:h-[170px]"
            src={About2Img}
            alt="Шоти біля бару"
            placeholder="blur"
            sizes="(max-width: 768px) 50vw, 300px"
          />
          <Image
            className="w-full h-[220px] rounded-3xl object-cover sm:h-[170px]"
            src={About3Img}
            alt="Гаряча страва на дерев'яній дошці"
            placeholder="blur"
            sizes="(max-width: 768px) 50vw, 300px"
          />
        </Reveal>

        <div className="flex flex-col gap-5 text-lg leading-relaxed sm:text-base">
          <SectionTitle subtitle="About us" className="mb-2">
            Про наш заклад
          </SectionTitle>
          <Reveal as="p" effect="up">
            Кафе Bunker з дружньою атмосферою розташоване недалеко від центра
            міста. Ми завжди радіємо нашим гостям і готові смачно їх нагодувати!
            Це місце, в якому можна гарно відпочити, зустрітися з друзями та
            відволіктися від буденних справ. Ти точно захочеш сюди повернутися.
          </Reveal>
          <Reveal as="p" effect="up">
            У нашому меню ти знайдеш страви на будь-який смак – від ситних
            сніданків до вишуканих десертів. Ми використовуємо тільки свіжі та
            якісні інгредієнти, щоб кожна страва приносила справжнє задоволення.
          </Reveal>
          <Reveal as="p" effect="up">
            Затишний інтер’єр, приємна музика та привітний персонал створюють
            особливу атмосферу, в якій кожен почувається як удома. Завітай до
            нас, щоб насолодитися чудовою кухнею, ароматною кавою та незабутнім
            відпочинком!
          </Reveal>
        </div>
      </div>
    </section>

    <DeliveryBand />
  </main>
);

export default About;

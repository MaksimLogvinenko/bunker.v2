import React from "react";
import Image from "next/image";
import { pageMeta } from "@/helpers/seo";
//components
import DeliveryBand from "@/components/DeliveryBand";
import PageHead from "@/components/PageHead";
//img
import HeadImg from "@/assets/img/gallery/gallery-7.jpg";
import About1Img from "@/assets/img/home/about-1.jpg";
import About2Img from "@/assets/img/home/about-2.png";
import About3Img from "@/assets/img/home/about-3.png";

export const metadata = pageMeta(
  "Про нас",
  "/about",
  "Кафе Bunker у Фастові: дружня атмосфера недалеко від центру міста, свіжі інгредієнти та страви на будь-який смак."
);

const About = () => (
  <main>
    <PageHead
      title="Про нас"
      text="Дружнє місце недалеко від центру Фастова."
      img={HeadImg}
    />

    <section className="section">
      <div className="container grid grid-cols-2 items-center gap-16 lg:gap-10 md:grid-cols-1">
        <div className="grid grid-cols-2 gap-4">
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
        </div>

        <div className="flex flex-col gap-5 text-lg leading-relaxed sm:text-base">
          <h2 className="title-section mb-2">Сюди хочеться повернутися</h2>
          <p>
            Ми завжди радіємо нашим гостям і готові смачно їх нагодувати! Це
            місце, в якому можна гарно відпочити, зустрітися з друзями та
            відволіктися від буденних справ.
          </p>
          <p>
            У нашому меню ти знайдеш страви на будь-який смак. Ми використовуємо
            тільки свіжі та якісні інгредієнти, щоб кожна страва приносила
            справжнє задоволення.
          </p>
          <p>
            Затишний інтер’єр, приємна музика та привітний персонал створюють
            особливу атмосферу, в якій кожен почувається як удома.
          </p>
        </div>
      </div>
    </section>

    <DeliveryBand />
  </main>
);

export default About;

import React from "react";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import Image from "next/image";
import { phone } from "@/helpers/variebles";
import { loadMenu } from "@/helpers/serverApi";
import { pageMeta } from "@/helpers/seo";
//component
import ContactsBlock from "@/components/ContactsBlock";
import DeliveryBand from "@/components/DeliveryBand";
import GalleryStrip from "@/components/GalleryStrip";
import NewItems from "@/components/NewItems";
import OpenStatus from "@/components/OpenStatus";
import Reviews from "@/components/Reviews";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import ValuesBand from "@/components/ValuesBand";
//img
import RoomImg from "@/assets/img/gallery/gallery-1.jpg";
import PlateImg from "@/assets/img/home/main.png";
import About1Img from "@/assets/img/home/about-1.jpg";
import About2Img from "@/assets/img/home/about-2.png";
import About3Img from "@/assets/img/home/about-3.png";

// Шаблон заголовка з layout.js на головну не діє, тому пишемо повністю
export const metadata = pageMeta(
  { absolute: "Кафе Bunker - Фастів | Головна" },
  "/",
);

const advantages = [
  "Драйв, ігри, справжні розмови",
  "Своя атмосфера",
  "Смачна і зрозуміла їжа",
  "Фірмові настоянки",
  "Історія, яку ти твориш",
];

export default async function Home() {
  const menu = await loadMenu();

  return (
    <main>
      <section className="relative overflow-hidden pt-[72px] md:pt-16">
        <div className="absolute inset-x-0 top-16 bottom-0 overflow-hidden sm:bottom-auto sm:h-[66svh]">
          <Image
            src={RoomImg}
            alt="Зал кафе Bunker з графіті та неоновим світлом"
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[center_48%] slow-zoom sm:object-[center_75%]"
          />
          <div className="hero-shade absolute inset-0" />
        </div>
        <div className="container relative flex flex-col justify-center items-start min-h-[calc(100svh-76px)] md:min-h-[calc(100svh-68px)] py-16 sm:justify-end sm:pt-[42svh] sm:pb-8">
          <h1 className="title-hero mb-6 max-w-[620px] rise">
            <span className="text-primary">Ласкаво</span> просимо до Кафе Bunker
          </h1>
          <p
            className="mb-8 text-xl sm:text-lg sm:mb-6 rise"
            style={{ "--delay": "140ms" }}
          >
            Кращий BUNKER твого міста!
          </p>
          <div
            className="flex flex-wrap gap-3 mb-8 sm:w-full sm:mb-6 rise"
            style={{ "--delay": "280ms" }}
          >
            <Link href="/menu" className="btn-primary sm:w-full">
              Перейти до меню
            </Link>
            <a href={phone.href} className="btn-ghost sm:w-full">
              Зателефонувати
            </a>
          </div>
          <div className="rise" style={{ "--delay": "420ms" }}>
            <OpenStatus />
          </div>
        </div>
        <div className="absolute inset-x-0 top-[72px] bottom-0 pointer-events-none lg:hidden">
          <div className="container relative h-full">
            <div className="absolute right-0 top-1/2 w-[560px] -translate-y-1/2 xl:w-[460px]">
              <div className="plate">
                <Image
                  src={PlateImg}
                  alt="Салат з морепродуктами"
                  sizes="(max-width: 1024px) 1px, 560px"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="neon relative" />
      </section>

      <section className="section">
        <div className="container grid grid-cols-2 items-center gap-16 lg:gap-10 md:grid-cols-1">
          <div>
            <SectionTitle subtitle="About us" className="mb-7">
              Коротко про наше кафе
            </SectionTitle>
            <Reveal
              as="p"
              effect="up"
              className="mb-7 text-lg leading-relaxed sm:text-base"
            >
              Бункер кафе у Фастові – це місце, де все по-справжньому! Твій
              локальний бар, де ігри, живі розмови та сміливий дизайн створюють
              атмосферу, що чіпляє з перших секунд. "Бункер" – це не просто
              назва: вона про твій простір для відпочинку і про стіни, що
              дарували захист у найважчі періоди, і вистояли попри складнощі. Ми
              сильніші, ніж будь-коли, і готові стати твоєю новою точкою збору.
              Приєднуйся до руху!
            </Reveal>
            <ul className="flex flex-col gap-4 mb-9">
              {advantages.map((item, index) => (
                <Reveal
                  as="li"
                  key={item}
                  effect="left"
                  delay={index * 80}
                  className="flex gap-3 text-lg sm:text-base"
                >
                  <span aria-hidden="true" className="text-primary font-bold">
                    ✓
                  </span>
                  {item}
                </Reveal>
              ))}
            </ul>
            <Link href="/about" className="btn-primary sm:w-full">
              Читати більше
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Reveal effect="right" className="col-span-2">
              <SmartImage
                src={About1Img}
                alt="Настільний футбол"
                sizes="(max-width: 768px) 100vw, 600px"
                wrapClassName="rounded-3xl h-[330px] sm:h-[230px]"
                className="w-full h-full object-cover object-bottom"
              />
            </Reveal>
            {[
              { img: About2Img, alt: "Шоти біля бару" },
              { img: About3Img, alt: "Гаряча страва на дерев'яній дошці" },
            ].map((item, index) => (
              <Reveal key={item.alt} effect="up" delay={(index + 1) * 120}>
                <SmartImage
                  src={item.img}
                  alt={item.alt}
                  sizes="(max-width: 768px) 50vw, 300px"
                  wrapClassName="rounded-3xl h-[220px] sm:h-[170px]"
                  className="w-full h-full object-cover"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section cq bg-darkLight">
        <div className="container mb-10 sm:mb-7">
          <SectionTitle subtitle="Gallery">Фотогалерея закладу</SectionTitle>
        </div>
        <GalleryStrip />
        <div className="container mt-10 sm:mt-7">
          <Link href="/gallery" className="btn-primary sm:w-full">
            Дивитись всю галерею
          </Link>
        </div>
      </section>

      <ValuesBand />

      <NewItems initialMenu={menu} />

      <DeliveryBand />

      <section className="section cq bg-darkLight">
        <div className="container mb-10 sm:mb-7">
          <SectionTitle subtitle="Testimonials">
            Що кажуть наші гості
          </SectionTitle>
        </div>
        <Reviews />
      </section>

      <ContactsBlock />
    </main>
  );
}

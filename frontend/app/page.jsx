import React from "react";
import Link from "next/link";
import Image from "next/image";
import { phone } from "@/helpers/variebles";
import { loadMenu } from "@/helpers/serverApi";
import { siteDescription } from "@/helpers/seo";
//component
import ContactsBlock from "@/components/ContactsBlock";
import DeliveryBand from "@/components/DeliveryBand";
import NewItems from "@/components/NewItems";
import OpenStatus from "@/components/OpenStatus";
import Reviews from "@/components/Reviews";
//img
import RoomImg from "@/assets/img/gallery/gallery-1.jpg";
import GameRoomImg from "@/assets/img/gallery/gallery-3.jpg";
import GameImg from "@/assets/img/gallery/gallery-6.jpg";
import DrinksImg from "@/assets/img/gallery/gallery-10.jpg";
import FoodImg from "@/assets/img/home/about-3.png";
import GuitarImg from "@/assets/img/gallery/gallery-5.jpg";

export const metadata = {
  title: { absolute: "Кафе Bunker у Фастові: бар, ігри, їжа та настоянки" },
  description: siteDescription,
  alternates: { canonical: "/" },
};

const reasons = [
  {
    title: "Ігри та розмови",
    text: "Збирай компанію на партію в настільний футбол.",
    img: GameImg,
    position: "center 88%",
    className: "col-span-2 sm:col-span-1",
  },
  {
    title: "Своя атмосфера",
    text: "Графіті, неон і сміливий дизайн.",
    img: GuitarImg,
    className: "",
  },
  {
    title: "Зрозуміла їжа",
    text: "Бургери, пательні, WOK, салати та снеки.",
    img: FoodImg,
    className: "",
  },
  {
    title: "Фірмові настоянки",
    text: "Просто з бутлів на барі.",
    img: DrinksImg,
    className: "col-span-2 sm:col-span-1",
  },
];

export default async function Home() {
  const menu = await loadMenu();

  return (
    <main>
      <section className="cq relative overflow-hidden pt-[72px] md:pt-16">
        <div className="grid grid-cols-2 min-h-[calc(100svh-72px)] max-h-[860px] md:grid-cols-1 md:max-h-none md:min-h-[calc(100svh-64px)]">
          <div className="relative z-10 flex flex-col justify-center items-start py-16 pr-8 pl-[max(40px,calc((100cqw-1240px)/2))] md:justify-end md:px-5 md:pt-[42svh] md:pb-8">
            <h1 className="title-page mb-6 sm:!text-[38px]">
              Твій бункер у Фастові
            </h1>
            <p className="max-w-[440px] mb-8 text-xl sm:text-lg sm:mb-6">
              Локальний бар, де ігри, живі розмови та сміливий дизайн створюють
              атмосферу, що чіпляє з перших секунд.
            </p>
            <div className="flex flex-wrap gap-3 mb-8 sm:w-full sm:mb-6">
              <Link href="/menu" className="btn-primary sm:w-full">
                Дивитись меню
              </Link>
              <a href={phone.href} className="btn-ghost sm:w-full">
                Зателефонувати
              </a>
            </div>
            <OpenStatus />
          </div>
          <div className="relative flex min-h-0 md:absolute md:inset-x-0 md:top-0 md:h-[66svh]">
            <div className="relative flex-[3]">
              <Image
                src={RoomImg}
                alt="Зал кафе Bunker з графіті та неоновим світлом"
                fill
                preload
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover md:object-[center_75%]"
              />
            </div>
            <div className="relative flex-[2] xl:hidden">
              <Image
                src={GameRoomImg}
                alt="Настільний футбол у залі"
                fill
                placeholder="blur"
                sizes="20vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-dark from-5% via-dark/30 via-45% to-transparent" />
          </div>
        </div>
        <div className="neon" />
      </section>

      <NewItems items={menu} />

      <section className="section bg-darkLight">
        <div className="container">
          <div className="grid grid-cols-2 gap-12 mb-12 md:grid-cols-1 md:gap-5 md:mb-8">
            <h2 className="title-section">Місце, де все по-справжньому</h2>
            <p className="text-lg leading-relaxed sm:text-base">
              «Бункер» – це не просто назва: вона про твій простір для
              відпочинку і про стіни, що дарували захист у найважчі періоди і
              вистояли попри складнощі. Ми сильніші, ніж будь-коли, і готові
              стати твоєю новою точкою збору. Приєднуйся до руху!
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-5 sm:grid-cols-1 sm:gap-3">
            {reasons.map((item) => (
              <li
                key={item.title}
                className={`relative flex items-end h-[380px] overflow-hidden rounded-3xl md:h-[280px] ${item.className}`}
              >
                <Image
                  src={item.img}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(max-width: 640px) 100vw, 66vw"
                  className="object-cover"
                  style={{ objectPosition: item.position }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />
                <div className="relative p-7 md:p-5">
                  <h3 className="font-display font-bold text-2xl mb-2 md:text-xl">
                    {item.title}
                  </h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 mt-10">
            <Link href="/gallery" className="btn-primary sm:w-full">
              Дивитись галерею
            </Link>
            <Link href="/about" className="btn-ghost sm:w-full">
              Більше про нас
            </Link>
          </div>
        </div>
      </section>

      <DeliveryBand />

      <section className="section cq bg-darkLight">
        <div className="container mb-10 sm:mb-7">
          <h2 className="title-section">Що кажуть наші гості</h2>
        </div>
        <Reviews />
      </section>

      <ContactsBlock />
    </main>
  );
}

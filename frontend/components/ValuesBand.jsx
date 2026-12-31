import React from "react";
import Image from "next/image";
import Reveal from "./Reveal";
//img
import BgImg from "@/assets/img/gallery/gallery-4.jpg";
import {
  PiCouchLight,
  PiGameControllerLight,
  PiHandshakeLight,
  PiWallLight,
} from "react-icons/pi";

const values = [
  { title: "Твій простір", icon: PiCouchLight },
  { title: "Завжди по-справжньому", icon: PiHandshakeLight },
  { title: "Ігри, Розмови, Вайб", icon: PiGameControllerLight },
  { title: "Стіни, що пам'ятають", icon: PiWallLight },
];

const ValuesBand = () => (
  <section className="relative overflow-hidden py-[110px] md:py-[70px]">
    <Image
      src={BgImg}
      alt=""
      fill
      placeholder="blur"
      sizes="100vw"
      className="object-cover object-[center_62%] drift"
    />
    <div className="absolute inset-0 bg-dark/60" />
    <ul className="container relative grid grid-cols-4 gap-10 lg:gap-5 md:grid-cols-2 md:gap-y-12">
      {values.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          delay={index * 120}
          className="flex flex-col items-center text-center"
        >
          <item.icon
            aria-hidden="true"
            className="mb-5 text-[112px] text-primary lg:text-[88px] md:mb-3"
          />
          <h3 className="text-xl font-bold text-balance sm:text-lg">
            {item.title}
          </h3>
        </Reveal>
      ))}
    </ul>
  </section>
);

export default ValuesBand;

"use client";
import React from "react";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";
import Link from "next/link";
//api
import { useGetMenuQuery } from "@/store/api";
import { formatPrice } from "@/helpers/format";
//components
import SectionTitle from "./SectionTitle";
import SmartImage from "./SmartImage";
import { CardSkeleton } from "./Skeletons";
//img
import NoPhoto from "@/assets/img/menu/nophoto.jpg";

const cardSize = "shrink-0 snap-start w-[320px] sm:w-[70vw]";

const NewItems = ({ initialMenu }) => {
  const { data, isError } = useGetMenuQuery();
  const menu = data ?? initialMenu;
  const list = (menu ?? []).filter((el) => el.is_new && el.is_available);

  // Блок ховається, якщо новинок немає або API недоступне
  if (menu ? !list.length : isError) return null;

  return (
    <section className="section cq">
      <div className="container flex items-end justify-between gap-6 mb-10 sm:flex-col sm:items-start sm:gap-3 sm:mb-7">
        <SectionTitle subtitle="New menu items">Новинки меню</SectionTitle>
        <Link
          href="/menu"
          className="shrink-0 pb-1 font-bold text-primary underline underline-offset-4"
        >
          Перейти до меню
        </Link>
      </div>
      <Carousel label="Новинки меню">
        {!menu &&
          [1, 2, 3, 4].map((n) => (
            <li key={n} className={cardSize}>
              <CardSkeleton />
            </li>
          ))}
        {list.map((item, index) => (
          <Reveal
            as="li"
            key={item.id}
            effect="zoom"
            delay={Math.min(index, 4) * 90}
            className={`relative flex flex-col ${cardSize}`}
          >
            <SmartImage
              src={item.image_url || NoPhoto}
              alt={item.name.trim()}
              width={640}
              height={640}
              sizes="(max-width: 640px) 70vw, 320px"
              wrapClassName="rounded-3xl mb-5"
              className="w-full aspect-square object-cover"
            />
            <span className="badge absolute top-4 left-4">Новинка</span>
            <h3 className="font-bold text-xl mb-1">{item.name.trim()}</h3>
            {item.ingredients && (
              <p className="text-mute mb-3 line-clamp-2">{item.ingredients}</p>
            )}
            <p className="mt-auto text-lg">
              <strong className="text-primary">
                {formatPrice(item.price)}
              </strong>
              {item.portion_size && (
                <span className="text-mute"> | {item.portion_size}</span>
              )}
            </p>
          </Reveal>
        ))}
      </Carousel>
    </section>
  );
};

export default NewItems;

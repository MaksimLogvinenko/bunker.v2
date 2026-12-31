import React from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/helpers/format";
import NoPhoto from "@/assets/img/home/about-3.png";

// Блок ховається, якщо новинок немає або API недоступне
const NewItems = ({ items }) => {
  const list = (items ?? []).filter((el) => el.is_new && el.is_available);
  if (!list.length) return null;

  return (
    <section className="section cq">
      <div className="container flex items-end justify-between gap-6 mb-10 sm:mb-7">
        <h2 className="title-section">Новинки меню</h2>
        <Link
          href="/menu"
          className="shrink-0 pb-1 font-bold text-primary underline underline-offset-4"
        >
          Усе меню
        </Link>
      </div>
      <ul
        tabIndex={0}
        aria-label="Новинки меню"
        className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory carousel"
      >
        {list.map((item) => (
          <li
            key={item.id}
            className="flex flex-col shrink-0 snap-start w-[320px] sm:w-[70vw]"
          >
            <Image
              src={item.image_url || NoPhoto}
              alt={item.name.trim()}
              width={640}
              height={640}
              sizes="(max-width: 640px) 70vw, 320px"
              className="w-full aspect-square object-cover rounded-3xl mb-5"
            />
            <h3 className="font-bold text-xl mb-1">{item.name.trim()}</h3>
            {item.ingredients && (
              <p className="text-mute mb-3 line-clamp-2">{item.ingredients}</p>
            )}
            <p className="mt-auto text-lg">
              <strong className="text-primary">
                {formatPrice(item.price)}
              </strong>
              {item.portion_size && (
                <span className="text-mute"> · {item.portion_size}</span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default NewItems;

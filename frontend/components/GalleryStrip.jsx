import React from "react";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";
import { galleryList } from "@/helpers/gallery";
import SmartImage from "./SmartImage";

const GalleryStrip = () => (
  <Carousel label="Фотогалерея закладу">
    {galleryList.slice(0, 7).map((item, index) => (
      <Reveal
        as="li"
        key={item.img.src}
        effect="zoom"
        delay={Math.min(index, 4) * 90}
        className="shrink-0 snap-start w-[290px] sm:w-[64vw]"
      >
        <SmartImage
          src={item.img}
          alt={item.alt}
          sizes="(max-width: 640px) 64vw, 290px"
          wrapClassName="rounded-3xl aspect-[3/4]"
          className="w-full h-full object-cover hover:scale-105"
        />
      </Reveal>
    ))}
  </Carousel>
);

export default GalleryStrip;

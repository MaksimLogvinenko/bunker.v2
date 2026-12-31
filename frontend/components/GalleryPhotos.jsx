"use client";
import React from "react";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import { galleryList } from "@/helpers/gallery";
import Modal from "./Modal";
import SmartImage from "./SmartImage";
import { HiArrowLeft, HiArrowRight, HiX } from "react-icons/hi";

const roundBtn =
  "flex items-center justify-center w-12 h-12 rounded-full bg-gray text-2xl duration-200 hover:bg-primary hover:text-dark";

const GalleryPhotos = () => {
  const [current, setCurrent] = React.useState(null);
  const touchX = React.useRef(0);

  const move = (step) =>
    setCurrent((i) => (i + step + galleryList.length) % galleryList.length);

  const active = current === null ? null : galleryList[current];

  return (
    <>
      <div className="columns-3 gap-5 md:columns-2 md:gap-3">
        {galleryList.map((item, index) => (
          <Reveal
            as="button"
            key={item.img.src}
            type="button"
            effect="up"
            aria-label={`Відкрити фото: ${item.alt}`}
            onClick={() => setCurrent(index)}
            className="group block w-full mb-5 overflow-hidden rounded-2xl break-inside-avoid md:mb-3"
          >
            <SmartImage
              src={item.img}
              alt={item.alt}
              sizes="(max-width: 768px) 50vw, 420px"
              className="w-full h-auto duration-500 group-hover:scale-105"
            />
          </Reveal>
        ))}
      </div>

      {active && (
        <Modal
          label="Перегляд фото"
          onClose={() => setCurrent(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
          }}
          className="w-screen h-[100dvh] max-w-none max-h-none !bg-dark"
        >
          <div className="flex flex-col h-full p-5 gap-4">
            <div className="relative flex-1 min-h-0">
              <Image
                key={active.img.src}
                src={active.img}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <p className="min-w-0">
                {active.alt}
                <span className="block text-sm text-mute">
                  {current + 1} з {galleryList.length}
                </span>
              </p>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Попереднє фото"
                  className={roundBtn}
                  onClick={() => move(-1)}
                >
                  <HiArrowLeft />
                </button>
                <button
                  type="button"
                  aria-label="Наступне фото"
                  className={roundBtn}
                  onClick={() => move(1)}
                >
                  <HiArrowRight />
                </button>
                <button
                  type="button"
                  aria-label="Закрити"
                  className={roundBtn}
                  onClick={() => setCurrent(null)}
                >
                  <HiX />
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default GalleryPhotos;

import React from "react";
import Image from "next/image";

const PageHead = ({ title, text, img, position = "center" }) => (
  <section className="relative pt-[72px] overflow-hidden bg-darkLight md:pt-16">
    <div className="absolute inset-y-0 right-0 w-1/2 md:w-full">
      <Image
        src={img}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-darkLight to-transparent md:bg-none md:bg-dark/70" />
    </div>
    <div className="container relative flex flex-col justify-center min-h-[320px] py-14 md:min-h-[240px]">
      <h1 className="title-page max-w-[640px]">{title}</h1>
      {text && <p className="mt-5 max-w-[460px] text-lg">{text}</p>}
    </div>
    <div className="neon relative -mb-0.5" />
  </section>
);

export default PageHead;

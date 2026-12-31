import React from "react";
import Link from "next/link";
import Image from "next/image";
//img
import BgImg from "@/assets/img/gallery/gallery-10.jpg";

export const metadata = { title: "Сторінку не знайдено" };

const NotFound = () => (
  <main className="relative flex items-center min-h-[100svh] py-28">
    <Image
      src={BgImg}
      alt=""
      fill
      placeholder="blur"
      sizes="100vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-dark/70" />
    <div className="container relative">
      <h1 className="font-display font-bold leading-none text-[200px] mb-5 rise sm:text-[28vw]">
        404
      </h1>
      <p className="text-3xl mb-8 sm:text-xl">На жаль, сторінку не знайдено</p>
      <div className="flex flex-wrap gap-3">
        <Link className="btn-primary sm:w-full" href="/">
          На головну
        </Link>
        <Link className="btn-ghost sm:w-full" href="/menu">
          Перейти до меню
        </Link>
      </div>
    </div>
  </main>
);

export default NotFound;

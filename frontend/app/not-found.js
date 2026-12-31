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
      <h1 className="title-page mb-5 max-w-[720px]">
        Такої сторінки в бункері немає
      </h1>
      <p className="text-lg mb-8">Помилка 404. Зате меню на місці.</p>
      <div className="flex flex-wrap gap-3">
        <Link className="btn-primary sm:w-full" href="/menu">
          Дивитись меню
        </Link>
        <Link className="btn-ghost sm:w-full" href="/">
          На головну
        </Link>
      </div>
    </div>
  </main>
);

export default NotFound;

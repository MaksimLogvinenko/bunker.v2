import React from "react";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import Link from "next/link";
import { freeDeliveryFrom, phone } from "@/helpers/variebles";
import DeliveryImg from "@/assets/img/about/delivery.png";

const DeliveryBand = () => (
  <section className="bg-primary text-dark">
    <div className="container flex items-center justify-between gap-10 py-12 md:flex-col md:items-start md:gap-6">
      <Reveal effect="left" className="max-w-[620px]">
        <p className="mb-2 text-lg font-bold">Food Delivery</p>
        <h2 className="title-section mb-7">
          Безкоштовна доставка від {freeDeliveryFrom} грн.
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/menu"
            className="btn-primary !bg-dark !text-white sm:w-full"
          >
            Перейти до меню
          </Link>
          <a
            href={phone.href}
            className="btn-ghost !border-dark/40 !text-dark hover:!border-dark sm:w-full"
          >
            {phone.title}
          </a>
        </div>
      </Reveal>
      <Reveal effect="right">
        <Image
          src={DeliveryImg}
          alt=""
          className="w-[260px] h-auto md:w-[180px] md:mx-auto"
        />
      </Reveal>
    </div>
  </section>
);

export default DeliveryBand;

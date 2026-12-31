import React from "react";
import Image from "next/image";
import Link from "next/link";
import { freeDeliveryFrom, phone } from "@/helpers/variebles";
import DeliveryImg from "@/assets/img/about/delivery.png";

const DeliveryBand = () => (
  <section className="bg-primary text-dark">
    <div className="container flex items-center justify-between gap-10 py-12 md:flex-col md:items-start md:gap-6">
      <div className="max-w-[620px]">
        <h2 className="title-section mb-4">
          Доставка безкоштовна від {freeDeliveryFrom} грн
        </h2>
        <p className="text-lg mb-7">
          Зберіть список у меню, а далі зателефонуйте або напишіть нам у Viber.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/menu"
            className="btn-primary !bg-dark !text-white sm:w-full"
          >
            Обрати страви
          </Link>
          <a
            href={phone.href}
            className="btn-ghost !border-dark/40 !text-dark hover:!border-dark sm:w-full"
          >
            {phone.title}
          </a>
        </div>
      </div>
      <Image
        src={DeliveryImg}
        alt=""
        className="w-[260px] h-auto md:w-[180px] md:mx-auto"
      />
    </div>
  </section>
);

export default DeliveryBand;

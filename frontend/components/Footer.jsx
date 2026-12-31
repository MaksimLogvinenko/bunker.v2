import React from "react";
import Link from "next/link";
import { contacts, menuList } from "@/helpers/variebles";
import SocialLinks from "./SocialLinks";

const Footer = () => (
  <footer className="bg-darkLight">
    <div className="container pt-16 pb-8 md:pt-12">
      <div className="flex justify-between gap-10 mb-12 md:flex-col">
        <div className="flex flex-col gap-3 max-w-[360px]">
          <p className="font-display font-bold text-2xl text-primary">
            Bunker <span className="text-white font-normal">Cafe</span>
          </p>
          <p className="font-bold">Графік роботи</p>
          <p>Пн - Нд (11:00 - 23:00)</p>
          {contacts.map((item) => (
            <a
              key={item.link}
              href={item.link}
              target={item.target}
              rel="noopener noreferrer"
              className="text-mute duration-200 hover:text-white"
            >
              {item.title}
            </a>
          ))}
        </div>
        <div>
          <h3 className="mb-4 font-bold text-xl">Меню</h3>
          <ul className="flex flex-col gap-3">
            {menuList.map((item) => (
              <li key={item.url}>
                <Link
                  href={item.url}
                  className="duration-200 hover:text-primary"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-xl">Соціальні мережі</h3>
          <SocialLinks />
        </div>
      </div>
      <p className="pt-6 border-t border-white/10 text-sm text-mute">
        © {new Date().getFullYear()} Кафе "Bunker". Розроблено{" "}
        <a className="underline" href="mailto:maksimlogvinenko98@gmail.com">
          WebDoze Studio
        </a>
        . Всі права захищено.
      </p>
    </div>
  </footer>
);

export default Footer;

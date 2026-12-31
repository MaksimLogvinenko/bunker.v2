"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuList, phone } from "@/helpers/variebles";
//components
import Modal from "./Modal";
import OpenStatus from "./OpenStatus";
import SocialLinks from "./SocialLinks";
//img
import { FaPhoneAlt } from "react-icons/fa";
import { HiMenuAlt4, HiX } from "react-icons/hi";

const Logo = ({ onClick }) => (
  <Link
    href="/"
    onClick={onClick}
    className="font-display font-bold text-xl text-primary"
  >
    bunker <span className="text-white font-normal">cafe</span>
  </Link>
);

const Header = () => {
  const pathname = usePathname();
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <header className="fixed z-30 top-0 inset-x-0 bg-dark/85 backdrop-blur-md border-b border-white/10">
      <div className="container flex items-center justify-between gap-6 h-[72px] md:h-16">
        <Logo />
        <nav aria-label="Головне меню" className="lg:hidden">
          <ul className="flex items-center gap-8">
            {menuList.map((item) => (
              <li key={item.url}>
                <Link
                  href={item.url}
                  aria-current={pathname === item.url ? "page" : undefined}
                  className="py-2 border-b-2 border-transparent duration-200 hover:text-primary aria-[current=page]:border-violet"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={phone.href}
            aria-label={`Зателефонувати: ${phone.title}`}
            className="inline-flex items-center gap-2 min-h-[44px] font-bold duration-200 hover:text-primary sm:w-11 sm:justify-center sm:rounded-full sm:bg-primary sm:text-dark"
          >
            <FaPhoneAlt />
            <span className="whitespace-nowrap sm:hidden">{phone.title}</span>
          </a>
          <button
            type="button"
            aria-label="Відкрити меню"
            onClick={() => setShowMenu(true)}
            className="hidden lg:flex items-center justify-center w-11 h-11 text-3xl"
          >
            <HiMenuAlt4 />
          </button>
        </div>
      </div>

      {showMenu && (
        <Modal
          label="Меню сайту"
          onClose={() => setShowMenu(false)}
          className="w-screen h-[100dvh] max-w-none max-h-none !bg-dark"
        >
          <div className="flex flex-col min-h-full container pb-10">
            <div className="flex items-center justify-between h-16">
              <Logo onClick={() => setShowMenu(false)} />
              <button
                type="button"
                aria-label="Закрити меню"
                onClick={() => setShowMenu(false)}
                className="flex items-center justify-center w-11 h-11 text-3xl"
              >
                <HiX />
              </button>
            </div>
            <ul className="flex flex-col gap-2 my-auto py-8">
              {menuList.map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    onClick={() => setShowMenu(false)}
                    aria-current={pathname === item.url ? "page" : undefined}
                    className="block py-2 font-display font-bold text-3xl aria-[current=page]:text-primary"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-5">
              <OpenStatus />
              <a href={phone.href} className="text-xl font-bold">
                {phone.title}
              </a>
              <SocialLinks />
            </div>
          </div>
        </Modal>
      )}
    </header>
  );
};

export default Header;

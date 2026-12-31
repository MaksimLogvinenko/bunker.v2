"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
//img
import { AiOutlineCloseCircle } from "react-icons/ai";

const HeaderMobile = ({ menuList, showMenu, setShowMenu }) => {
  const pathname = usePathname();

  // Поки меню відкрите, сторінка під ним не гортається, Esc його закриває
  React.useEffect(() => {
    if (!showMenu) return;
    const onKeyDown = (e) => e.key === "Escape" && setShowMenu(false);
    // повернули планшет або розтягнули вікно: меню вже не видно
    const wide = matchMedia("(min-width: 769px)");
    const onWide = () => wide.matches && setShowMenu(false);
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
    };
  }, [showMenu, setShowMenu]);

  return (
    <aside
      className={`${
        showMenu ? "translate-x-0 visible" : "translate-x-full invisible"
      } hidden md:flex z-30 justify-center items-center fixed w-full h-full min-h-[100dvh] bg-dark/90 backdrop-blur-[4px] duration-300`}
    >
      <button
        type="button"
        aria-label="Закрити меню"
        onClick={() => setShowMenu(false)}
        className="absolute text-4xl text-white top-5 right-5"
      >
        <AiOutlineCloseCircle />
      </button>
      <div className="container">
        <div className="flex flex-col">
          <p className="text-primary text-4xl text-center font-bold mb-16">
            Bunker <span className="text-white">cafe</span>
          </p>
          <nav className="flex justify-center">
            <ul className="flex flex-col gap-8 text-center">
              {menuList.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <li key={item.title}>
                    <Link
                      onClick={() => {
                        setTimeout(() => setShowMenu(false), 500);
                      }}
                      className="relative font-inter text-3xl text-white duration-300 hover:text-primary sm:text-2xl"
                      href={item.url}
                    >
                      {item.title}
                      <div
                        className={
                          isActive
                            ? "absolute w-[7px] h-[7px] bg-primary -bottom-3 left-1/2 -translate-x-1/2 rounded-full opacity-100 visible duration-300"
                            : "opacity-0 invisible"
                        }
                      ></div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default HeaderMobile;

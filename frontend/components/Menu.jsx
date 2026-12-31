"use client";
import React from "react";
import Image from "next/image";
//api
import { useGetMenuQuery, useGetCategoriesQuery } from "@/store/api";
//img
import NoPhoto from "../assets/img/menu/nophoto.jpg";

const Menu = ({ initialMenu, initialCategories }) => {
  const [currentCategorie, setCurrentCategorie] = React.useState(null);
  // Сервер віддає готове меню, клієнт тихо оновлює його свіжими даними
  const menuQuery = useGetMenuQuery();
  const categoriesQuery = useGetCategoriesQuery();
  const menu = menuQuery.data ?? initialMenu;
  const categories = categoriesQuery.data ?? initialCategories;

  // Смуга прокрутки схована дизайном, тому мишкою ряд категорій гортає колесо
  const barRef = React.useRef(null);
  React.useEffect(() => {
    const bar = barRef.current;
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const end = bar.scrollWidth - bar.clientWidth;
      // дійшли до краю: далі гортається сама сторінка
      if (e.deltaY > 0 ? bar.scrollLeft >= end - 1 : bar.scrollLeft <= 0)
        return;
      e.preventDefault();
      bar.scrollLeft += e.deltaY;
    };
    bar.addEventListener("wheel", onWheel, { passive: false });
    return () => bar.removeEventListener("wheel", onWheel);
  }, []);

  const selectCategorie = (id) => (e) => {
    setCurrentCategorie(id);
    e.currentTarget.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  };

  // Порядок такий, як задано в адмінці: спершу категорії, потім страви в них
  const items = React.useMemo(() => {
    const place = new Map(categories?.map((cat, index) => [cat.id, index]));
    const order = (el) => place.get(el.category_id) ?? place.size;
    return (menu ?? [])
      .filter(
        (el) =>
          el.is_available &&
          (currentCategorie === null || el.category_id === currentCategorie),
      )
      .sort((a, b) => order(a) - order(b) || a.ordering - b.ordering);
  }, [menu, categories, currentCategorie]);

  return (
    <div className="relative flex flex-col">
      <div
        ref={barRef}
        className="flex items-center gap-2 overflow-y-auto mb-10"
      >
        {categories && (
          <button
            type="button"
            aria-pressed={currentCategorie === null}
            className={`${
              currentCategorie === null ? "bg-primary" : "bg-gray"
            } px-3 py-2 font-medium rounded-md duration-300 min-w-max w-full hover:bg-primary`}
            onClick={selectCategorie(null)}
          >
            Все меню
          </button>
        )}
        {categories?.map((item) => (
          <button
            type="button"
            aria-pressed={currentCategorie === item.id}
            key={item.id}
            className={`${
              currentCategorie === item.id ? "bg-primary" : "bg-gray"
            } px-3 py-2 font-medium rounded-md duration-300 min-w-max w-full hover:bg-primary`}
            onClick={selectCategorie(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      {!menu &&
        (menuQuery.isError ? (
          <div className="flex flex-col items-center text-center">
            <p className="mb-5">Не вдалося завантажити меню.</p>
            <button
              type="button"
              aria-pressed={currentCategorie === item.id}
              type="button"
              className="btn-primary max-w-[260px]"
              onClick={() => {
                menuQuery.refetch();
                categoriesQuery.refetch();
              }}
            >
              Спробувати ще раз
            </button>
          </div>
        ) : (
          <p className="text-center mb-5">Завантаження...</p>
        ))}
      {menu && !items.length && <p>Нічого не знайдено</p>}
      {items.length > 0 && (
        <div className="flex flex-wrap items-stretch gap-10 sm:gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-col w-[calc(20%_-_32px)] pb-4 border-b border-primary lg:w-[calc(25%_-_30px)] md:w-[calc(33%_-_25px)] sm:w-[calc(50%_-_10px)]"
            >
              {item.is_new && (
                <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-[#640001] text-sm sm:p-1 sm:text-xs">
                  New
                </span>
              )}
              <Image
                src={item.image_url || NoPhoto}
                alt={`Bunker cafe - ${item.name} | м.Фастів`}
                className="w-full h-[200px] object-cover object-center rounded-xl mb-6 sm:h-[150px]"
                width={400}
                height={400}
                sizes="(max-width: 640px) 50vw, 260px"
              />
              <h4 className="text-lg text-center font-bold text-primary mb-3">
                {item.name}
              </h4>
              <p className="text-center mb-2">{item.ingredients}</p>
              <strong className="text-xl text-center font-bold">
                {item.price} грн{item.portion_size && ` | ${item.portion_size}`}
              </strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;

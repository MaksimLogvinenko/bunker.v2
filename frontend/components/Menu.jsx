"use client";
import React from "react";
import Image from "next/image";
//api
import { useGetMenuQuery, useGetCategoriesQuery } from "@/store/api";
//helpers
import { formatPrice, plural } from "@/helpers/format";
import { phone } from "@/helpers/variebles";
//components
import Modal from "./Modal";
import MenuOrder from "./MenuOrder";
//img
import { HiMinus, HiPlus, HiSearch, HiX } from "react-icons/hi";

const STORAGE_KEY = "bunker-list";

const Counter = ({ item, count, onChange }) => {
  const btn =
    "flex items-center justify-center w-11 h-11 rounded-full text-lg duration-200";

  if (!count) {
    return (
      <button
        type="button"
        aria-label={`Додати до списку: ${item.name}`}
        onClick={() => onChange(item.id, 1)}
        className={`${btn} shrink-0 bg-gray hover:bg-primary hover:text-dark`}
      >
        <HiPlus />
      </button>
    );
  }

  return (
    <div className="flex items-center shrink-0 rounded-full bg-primary text-dark font-bold">
      <button
        type="button"
        aria-label={`Менше: ${item.name}`}
        onClick={() => onChange(item.id, count - 1)}
        className={btn}
      >
        <HiMinus />
      </button>
      <span aria-live="polite" className="min-w-[20px] text-center">
        {count}
      </span>
      <button
        type="button"
        aria-label={`Більше: ${item.name}`}
        onClick={() => onChange(item.id, count + 1)}
        className={btn}
      >
        <HiPlus />
      </button>
    </div>
  );
};

const Price = ({ item }) => (
  <p className="min-w-0">
    <strong className="block text-lg whitespace-nowrap">
      {formatPrice(item.price)}
    </strong>
    {item.portion_size && (
      <span className="text-sm text-mute break-words">{item.portion_size}</span>
    )}
  </p>
);

const NewBadge = () => (
  <span className="px-3 py-1 rounded-full bg-violet text-dark text-sm font-bold">
    Новинка
  </span>
);

const Menu = ({ initialMenu, initialCategories }) => {
  const [category, setCategory] = React.useState(null);
  const [search, setSearch] = React.useState("");
  const [detail, setDetail] = React.useState(null);
  const [list, setList] = React.useState({});
  const topRef = React.useRef(null);

  // Сервер віддає готове меню, клієнт тихо оновлює його свіжими даними
  const menuQuery = useGetMenuQuery();
  const categoriesQuery = useGetCategoriesQuery();
  const menuItems = menuQuery.data ?? initialMenu;
  const categories = categoriesQuery.data ?? initialCategories;

  React.useEffect(() => {
    try {
      setList(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {});
    } catch {
      // зіпсоване або недоступне сховище: починаємо з порожнього списку
    }
  }, []);

  const saveList = (next) => {
    setList(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // приватний режим: список живе до закриття сторінки
    }
  };

  const changeCount = (id, count) => {
    const next = { ...list };
    if (count > 0) next[id] = Math.min(count, 99);
    else delete next[id];
    saveList(next);
  };

  const available = React.useMemo(
    () => (menuItems ?? []).filter((el) => el.is_available),
    [menuItems],
  );

  const query = search.trim().toLowerCase();
  const sections = React.useMemo(
    () =>
      (categories ?? [])
        .filter((cat) => query || category === null || cat.id === category)
        .map((cat) => ({
          ...cat,
          items: available
            .filter(
              (el) =>
                el.category_id === cat.id &&
                (!query ||
                  `${el.name} ${el.ingredients ?? ""}`
                    .toLowerCase()
                    .includes(query)),
            )
            .sort((a, b) => a.ordering - b.ordering),
        }))
        .filter((cat) => cat.items.length),
    [categories, available, category, query],
  );

  if (!menuItems || !categories) {
    const failed = menuQuery.isError || categoriesQuery.isError;
    return (
      <div className="container py-24 text-center" role="status">
        {failed ? (
          <>
            <p className="text-xl mb-6">
              Не вдалося завантажити меню. Спробуйте ще раз або зателефонуйте:{" "}
              <a className="text-primary font-bold" href={phone.href}>
                {phone.title}
              </a>
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                menuQuery.refetch();
                categoriesQuery.refetch();
              }}
            >
              Спробувати ще раз
            </button>
          </>
        ) : (
          <p className="text-xl">Завантажуємо меню…</p>
        )}
      </div>
    );
  }

  const chooseCategory = (id) => {
    setCategory(id);
    setSearch("");
    topRef.current.scrollIntoView();
  };

  const chips = [{ id: null, name: "Усе меню" }, ...categories];
  const found = sections.reduce((sum, cat) => sum + cat.items.length, 0);
  const ordered = available.filter((el) => list[el.id]);

  return (
    <div ref={topRef} className="scroll-mt-[72px] md:scroll-mt-16">
      <div className="sticky z-20 top-[72px] bg-dark/95 border-b border-white/10 md:top-16">
        <div className="container flex items-center gap-5 py-4 lg:flex-col lg:items-stretch lg:gap-3 lg:py-3">
          <div className="relative w-[260px] shrink-0 lg:w-full">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-mute" />
            <input
              type="search"
              id="menu-search"
              aria-label="Пошук у меню"
              placeholder="Страва або інгредієнт"
              className="form-input !pl-11 !rounded-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="no-scrollbar flex gap-2 min-w-0 overflow-x-auto p-1 lg:-mx-5 lg:px-5">
            {chips.map((item) => (
              <button
                key={item.id ?? "all"}
                type="button"
                aria-pressed={!query && category === item.id}
                onClick={() => chooseCategory(item.id)}
                className="shrink-0 min-h-[44px] px-4 rounded-full bg-gray duration-200 hover:bg-white/25 aria-pressed:bg-primary aria-pressed:text-dark aria-pressed:font-bold"
              >
                {item.name.trim()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container pt-12 pb-32 md:pt-8">
        <p className="sr-only" aria-live="polite">
          {query &&
            `Знайдено ${found} ${plural(found, "позиція", "позиції", "позицій")}`}
        </p>
        {!sections.length && (
          <p className="py-16 text-center text-xl">
            {query
              ? `За запитом «${search.trim()}» нічого не знайшли.`
              : "У цій категорії поки порожньо."}
          </p>
        )}

        {sections.map((cat) => {
          const withPhoto = cat.items.filter((el) => el.image_url);
          const noPhoto = cat.items.filter((el) => !el.image_url);

          return (
            <section key={cat.id} className="mb-16 md:mb-12">
              <h2 className="font-display font-bold text-[28px] mb-7 sm:text-xl sm:mb-5">
                {cat.name.trim()}
              </h2>

              {withPhoto.length > 0 && (
                <ul className="grid grid-cols-4 gap-x-5 gap-y-10 lg:grid-cols-3 sm:grid-cols-2 sm:gap-x-3 sm:gap-y-7">
                  {withPhoto.map((item) => (
                    <li key={item.id} className="flex flex-col min-w-0">
                      <button
                        type="button"
                        onClick={() => setDetail(item)}
                        className="group relative block text-left mb-4 rounded-2xl"
                      >
                        <span className="block overflow-hidden rounded-2xl mb-3 bg-darkLight">
                          <Image
                            src={item.image_url}
                            alt=""
                            width={600}
                            height={600}
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
                            className="w-full aspect-square object-cover duration-500 group-hover:scale-105"
                          />
                        </span>
                        {item.is_new && (
                          <span className="absolute top-3 left-3">
                            <NewBadge />
                          </span>
                        )}
                        <span className="block font-bold text-lg leading-snug mb-1 break-words sm:text-base">
                          {item.name.trim()}
                        </span>
                        {item.ingredients && (
                          <span className="text-sm text-mute line-clamp-3">
                            {item.ingredients}
                          </span>
                        )}
                      </button>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-auto">
                        <Price item={item} />
                        <Counter
                          item={item}
                          count={list[item.id]}
                          onChange={changeCount}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {noPhoto.length > 0 && (
                <ul
                  className={`grid grid-cols-2 gap-x-12 md:grid-cols-1 ${
                    withPhoto.length ? "mt-8" : ""
                  }`}
                >
                  {noPhoto.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 py-4 border-t border-white/15"
                    >
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg leading-snug break-words">
                          {item.name.trim()} {item.is_new && <NewBadge />}
                        </h3>
                        {item.ingredients && (
                          <p className="text-sm text-mute">
                            {item.ingredients}
                          </p>
                        )}
                      </div>
                      <div className="text-right max-w-[40%]">
                        <Price item={item} />
                      </div>
                      <Counter
                        item={item}
                        count={list[item.id]}
                        onChange={changeCount}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {detail && (
        <Modal
          label={detail.name}
          onClose={() => setDetail(null)}
          className="w-[calc(100%-32px)] max-w-[520px] rounded-3xl"
        >
          <button
            type="button"
            aria-label="Закрити"
            onClick={() => setDetail(null)}
            className="absolute z-10 top-4 right-4 flex items-center justify-center w-11 h-11 rounded-full bg-dark text-xl"
          >
            <HiX />
          </button>
          <Image
            src={detail.image_url}
            alt={detail.name.trim()}
            width={1040}
            height={1040}
            sizes="520px"
            className="w-full aspect-square max-h-[45svh] object-cover"
          />
          <div className="p-7 sm:p-5">
            <h2 className="font-display font-bold text-2xl mb-3 sm:text-xl">
              {detail.name.trim()}
            </h2>
            {detail.ingredients && (
              <p className="text-mute mb-3">{detail.ingredients}</p>
            )}
            {detail.description && <p className="mb-3">{detail.description}</p>}
            <div className="flex items-center justify-between gap-4 mt-5">
              <Price item={detail} />
              <Counter
                item={detail}
                count={list[detail.id]}
                onChange={changeCount}
              />
            </div>
          </div>
        </Modal>
      )}

      <MenuOrder
        items={ordered}
        list={list}
        onClear={() => saveList({})}
        renderCounter={(item) => (
          <Counter item={item} count={list[item.id]} onChange={changeCount} />
        )}
      />
    </div>
  );
};

export default Menu;

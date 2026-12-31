"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { plural } from "@/helpers/format";
//api
import {
  api,
  useDeleteCategorieItemMutation,
  useDeleteMenuItemMutation,
  useEditCategorieItemMutation,
  useEditMenuItemMutation,
  useGetCategoriesQuery,
  useGetMenuQuery,
} from "@/store/api";
import { logout } from "@/store/authSlice";
//components
import AdminCategoryForm from "@/components/admin/AdminCategoryForm";
import AdminConfirm from "@/components/admin/AdminConfirm";
import AdminDishForm from "@/components/admin/AdminDishForm";
import AdminDishRow, { iconButton } from "@/components/admin/AdminDishRow";
//img
import {
  MdAdd,
  MdArrowDownward,
  MdArrowUpward,
  MdDeleteOutline,
  MdEdit,
  MdLogout,
} from "react-icons/md";

const filters = [
  { id: "all", title: "Усі страви", test: () => true },
  { id: "nophoto", title: "Без фото", test: (el) => !el.image_url },
  { id: "hidden", title: "Немає в наявності", test: (el) => !el.is_available },
  { id: "new", title: "Новинки", test: (el) => el.is_new },
];

const chip =
  "shrink-0 px-4 min-h-[44px] rounded-full bg-gray whitespace-nowrap duration-200 hover:bg-gray/70 aria-pressed:bg-primary aria-pressed:text-white aria-pressed:font-bold";

const dishes = (n) => `${n} ${plural(n, "страва", "страви", "страв")}`;

export default function AdminPage() {
  const token = useSelector((state) => state.auth.token);
  const router = useRouter();
  const dispatch = useDispatch();
  const [mounted, setMounted] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("all");
  const [categoryId, setCategoryId] = React.useState("");
  const [dishForm, setDishForm] = React.useState(null);
  const [categoryForm, setCategoryForm] = React.useState(null);
  const [confirm, setConfirm] = React.useState(null);
  const [ordering, setOrdering] = React.useState(false);

  const menuQuery = useGetMenuQuery();
  const categoriesQuery = useGetCategoriesQuery();
  const [editDish] = useEditMenuItemMutation();
  const [deleteDish] = useDeleteMenuItemMutation();
  const [editCategory] = useEditCategorieItemMutation();
  const [deleteCategory] = useDeleteCategorieItemMutation();
  const menu = menuQuery.data;
  const categories = categoriesQuery.data;

  React.useEffect(() => setMounted(true), []);
  React.useEffect(() => {
    if (!token) router.push("/admin/login");
  }, [token, router]);

  const query = search.trim().toLowerCase();
  const isFiltered = Boolean(query) || filter !== "all";
  const sections = React.useMemo(() => {
    const { test } = filters.find((el) => el.id === filter);
    return (categories ?? [])
      .filter((cat) => !categoryId || cat.id === Number(categoryId))
      .map((cat) => {
        const all = (menu ?? [])
          .filter((el) => el.category_id === cat.id)
          .sort((a, b) => a.ordering - b.ordering);
        const items = all.filter(
          (el) =>
            test(el) &&
            `${el.name} ${el.ingredients ?? ""}`.toLowerCase().includes(query),
        );
        return { cat, all, items };
      })
      .filter(({ items }) => items.length || !isFiltered);
  }, [menu, categories, categoryId, filter, query, isFiltered]);

  if (!mounted || !token) return <main className="min-h-[70vh]" />;

  // Нумерує список заново і відправляє лише те, що змінилося.
  // Новий порядок видно одразу, при помилці повертається старий
  const saveOrder = async (kind, list) => {
    const changed = list
      .map((el, index) => ({
        id: el.id,
        was: el.ordering,
        ordering: index + 1,
      }))
      .filter((el) => el.was !== el.ordering);
    if (!changed.length) return;

    const patch = dispatch(
      api.util.updateQueryData(
        kind === "menu" ? "getMenu" : "getCategories",
        undefined,
        (draft) => {
          changed.forEach(({ id, ordering }) => {
            const el = draft.find((item) => item.id === id);
            if (el) el.ordering = ordering;
          });
          if (kind !== "menu") draft.sort((a, b) => a.ordering - b.ordering);
        },
      ),
    );
    const save = ({ id, ordering }) =>
      kind === "menu"
        ? editDish({ id, updatedMenuItem: { ordering } }).unwrap()
        : editCategory({ id, updatedCategorieItem: { ordering } }).unwrap();

    setOrdering(true);
    try {
      // не більше чотирьох запитів одночасно
      const queue = [...changed];
      const worker = async () => {
        while (queue.length) await save(queue.shift());
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
    } catch {
      patch.undo();
      toast.error("Не вдалося зберегти порядок");
    } finally {
      setOrdering(false);
    }
  };

  const move = (kind, list, index, step) => {
    const next = [...list];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    saveOrder(kind, next);
  };

  const patchDish = async (id, updatedMenuItem) => {
    try {
      await editDish({ id, updatedMenuItem }).unwrap();
      if (updatedMenuItem.price) toast.success("Ціну збережено");
    } catch {
      toast.error("Не вдалося зберегти, повернули як було");
    }
  };

  const askDeleteDish = (item) =>
    setConfirm({
      title: `Видалити «${item.name.trim()}»?`,
      text: "Повернути страву не вийде. Якщо вона просто закінчилась, краще вимкніть «В наявності».",
      action: "Видалити",
      onConfirm: async () => {
        try {
          await deleteDish(item.id).unwrap();
          toast.success("Страву видалено");
        } catch {
          toast.error("Не вдалося видалити страву");
        }
      },
    });

  const askDeleteCategory = (cat, count) =>
    setConfirm({
      title: `Видалити категорію «${cat.name.trim()}»?`,
      text: count
        ? `Разом з нею назавжди зникне все, що в ній: ${dishes(count)}. Щоб зберегти страви, спершу перенесіть їх в іншу категорію.`
        : "У цій категорії немає страв.",
      action: count ? `Видалити і ${dishes(count)}` : "Видалити",
      onConfirm: async () => {
        try {
          await deleteCategory(cat.id).unwrap();
          setCategoryId("");
          toast.success("Категорію видалено");
        } catch {
          toast.error("Не вдалося видалити категорію");
        }
      },
    });

  const ready = menu && categories;
  const failed = !ready && (menuQuery.isError || categoriesQuery.isError);

  return (
    <main className="min-h-[70vh] pt-[180px] pb-16">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h1 className="title-section">Меню кафе</h1>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!ready}
              onClick={() =>
                setDishForm({ category_id: Number(categoryId) || "" })
              }
              className="inline-flex items-center gap-2 px-5 min-h-[48px] rounded-xl bg-primary text-white font-bold duration-200 hover:bg-primaryHover disabled:opacity-60"
            >
              <MdAdd className="text-xl" /> Страва
            </button>
            <button
              type="button"
              disabled={!ready}
              onClick={() => setCategoryForm({})}
              className="inline-flex items-center gap-2 px-5 min-h-[48px] rounded-xl bg-gray duration-200 hover:bg-gray/70 disabled:opacity-60"
            >
              <MdAdd className="text-xl" /> Категорія
            </button>
            <button
              type="button"
              title="Вийти"
              aria-label="Вийти"
              onClick={() => {
                dispatch(logout());
                router.push("/admin/login");
              }}
              className={iconButton}
            >
              <MdLogout />
            </button>
          </div>
        </div>
      </div>

      <div className="sticky z-20 top-0 py-3 bg-dark/95 backdrop-blur-md border-b border-white/10">
        <div className="container flex flex-wrap gap-3">
          <input
            type="search"
            placeholder="Пошук за назвою або інгредієнтом"
            aria-label="Пошук страви"
            autoComplete="off"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-input flex-1 !w-auto min-w-[220px] md:min-w-0"
          />
          <select
            aria-label="Категорія"
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value);
              window.scrollTo({ top: 0 });
            }}
            className="admin-input !w-[240px] md:!w-[45%]"
          >
            <option value="">Усі категорії</option>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name.trim()}
              </option>
            ))}
          </select>
          <div className="no-scrollbar flex gap-2 overflow-x-auto lg:basis-full">
            {filters.map((el) => (
              <button
                key={el.id}
                type="button"
                aria-pressed={filter === el.id}
                onClick={() => setFilter(el.id)}
                className={chip}
              >
                {el.title} {menu && menu.filter(el.test).length}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container pt-6">
        {failed && (
          <div className="py-10 text-center">
            <p className="mb-4">Не вдалося завантажити меню.</p>
            <button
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
        )}
        {!ready && !failed && (
          <div role="status" aria-label="Завантаження" className="grid gap-3">
            {Array.from({ length: 8 }, (_, i) => (
              <div
                key={i}
                className="h-20 rounded-2xl bg-darkLight animate-pulse"
              />
            ))}
          </div>
        )}
        {ready && !sections.length && (
          <p className="py-10 text-center text-mute">
            {isFiltered ? "Нічого не знайдено" : "Додайте першу категорію"}
          </p>
        )}

        {ready &&
          sections.map(({ cat, all, items }) => {
            const place = categories.findIndex((el) => el.id === cat.id);
            const name = cat.name.trim();
            return (
              <section key={cat.id} className="mb-8">
                <div className="flex flex-wrap items-center gap-x-3 mb-2">
                  <h2 className="font-bold text-xl break-words sm:text-lg">
                    {name}
                  </h2>
                  <span className="text-sm text-mute">
                    {dishes(items.length)}
                  </span>
                  <div className="flex ml-auto">
                    <button
                      type="button"
                      title="Додати страву сюди"
                      aria-label={`Додати страву: ${name}`}
                      onClick={() => setDishForm({ category_id: cat.id })}
                      className={iconButton}
                    >
                      <MdAdd />
                    </button>
                    {!isFiltered && !categoryId && (
                      <>
                        <button
                          type="button"
                          title="Категорію вище"
                          aria-label={`Категорію вище: ${name}`}
                          disabled={ordering || place === 0}
                          onClick={() =>
                            move("categories", categories, place, -1)
                          }
                          className={iconButton}
                        >
                          <MdArrowUpward />
                        </button>
                        <button
                          type="button"
                          title="Категорію нижче"
                          aria-label={`Категорію нижче: ${name}`}
                          disabled={ordering || place === categories.length - 1}
                          onClick={() =>
                            move("categories", categories, place, 1)
                          }
                          className={iconButton}
                        >
                          <MdArrowDownward />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      title="Перейменувати"
                      aria-label={`Перейменувати: ${name}`}
                      onClick={() => setCategoryForm(cat)}
                      className={iconButton}
                    >
                      <MdEdit />
                    </button>
                    <button
                      type="button"
                      title="Видалити категорію"
                      aria-label={`Видалити категорію: ${name}`}
                      onClick={() => askDeleteCategory(cat, all.length)}
                      className={`${iconButton} hover:bg-red`}
                    >
                      <MdDeleteOutline />
                    </button>
                  </div>
                </div>
                {items.length ? (
                  <ul className="rounded-2xl bg-darkLight border border-white/10">
                    {items.map((item, index) => (
                      <AdminDishRow
                        key={item.id}
                        item={item}
                        canMove={!isFiltered}
                        isFirst={ordering || index === 0}
                        isLast={ordering || index === items.length - 1}
                        onMove={(step) => move("menu", items, index, step)}
                        onPatch={(patch) => patchDish(item.id, patch)}
                        onEdit={() => setDishForm(item)}
                        onCopy={() => setDishForm({ ...item, id: undefined })}
                        onDelete={() => askDeleteDish(item)}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="p-5 rounded-2xl border border-dashed border-white/20 text-mute">
                    Порожня категорія, на сайті її не видно.
                  </p>
                )}
              </section>
            );
          })}
      </div>

      {dishForm && (
        <AdminDishForm
          dish={dishForm}
          menu={menu}
          categories={categories}
          saveOrder={saveOrder}
          onClose={() => setDishForm(null)}
        />
      )}
      {categoryForm && (
        <AdminCategoryForm
          category={categoryForm}
          nextOrdering={Math.max(0, ...categories.map((el) => el.ordering)) + 1}
          onClose={() => setCategoryForm(null)}
        />
      )}
      {confirm && (
        <AdminConfirm {...confirm} onClose={() => setConfirm(null)} />
      )}
    </main>
  );
}

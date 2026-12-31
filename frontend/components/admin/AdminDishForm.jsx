import React from "react";
import { toast } from "react-toastify";
import { parsePrice } from "@/helpers/format";
//api
import {
  useCreateMenuItemMutation,
  useEditMenuItemMutation,
} from "@/store/api";
//components
import Modal from "../Modal";
import AdminConfirm from "./AdminConfirm";
import AdminToggle from "./AdminToggle";
//img
import { MdClose, MdOutlineAddAPhoto } from "react-icons/md";

const uploadUrl = "https://api.cloudinary.com/v1_1/dhozoa8m9/image/upload";

const toForm = (dish) => ({
  name: dish.name ?? "",
  category_id: dish.category_id ?? "",
  price: dish.price ? String(dish.price) : "",
  portion_size: dish.portion_size ?? "",
  ingredients: dish.ingredients ?? "",
  description: dish.description ?? "",
  image_url: dish.image_url ?? null,
  is_available: dish.is_available ?? true,
  is_new: dish.is_new ?? false,
  place: null, // null: місце у списку не чіпали
});

// dish без id означає нову страву, решта полів тоді просто підставляється
const AdminDishForm = ({ dish, menu, categories, saveOrder, onClose }) => {
  const isNew = !dish.id;
  const [initial, setInitial] = React.useState(() => toForm(dish));
  const [form, setForm] = React.useState(initial);
  const [errors, setErrors] = React.useState({});
  const [uploading, setUploading] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [askClose, setAskClose] = React.useState(false);
  const [createDish, creating] = useCreateMenuItemMutation();
  const [editDish, editing] = useEditMenuItemMutation();
  const nameRef = React.useRef(null);
  const saving = creating.isLoading || editing.isLoading;
  const dirty = Object.keys(form).some((key) => form[key] !== initial[key]);

  const set = (patch) => {
    setForm((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => ({ ...prev, [Object.keys(patch)[0]]: undefined }));
  };
  const field = (name) => ({
    id: `dish-${name}`,
    value: form[name],
    onChange: (e) => set({ [name]: e.target.value }),
    "aria-invalid": Boolean(errors[name]),
    className: "admin-input aria-[invalid=true]:border-red",
    autoComplete: "off",
  });

  const categoryId = Number(form.category_id);
  const neighbours = menu
    .filter((el) => el.category_id === categoryId && el.id !== dish.id)
    .sort((a, b) => a.ordering - b.ordering);
  const sameCategory = !isNew && categoryId === dish.category_id;
  const currentPlace = sameCategory
    ? menu
        .filter((el) => el.category_id === categoryId)
        .sort((a, b) => a.ordering - b.ordering)
        .findIndex((el) => el.id === dish.id)
    : neighbours.length;

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Це не фото");
    if (file.size > 10 * 1024 * 1024) {
      return toast.error("Фото завелике, потрібно до 10 МБ");
    }

    const body = new FormData();
    body.append("file", file);
    body.append("upload_preset", "bunker");
    body.append("folder", "menu");

    setUploading(true);
    try {
      const res = await fetch(uploadUrl, { method: "POST", body });
      const data = await res.json();
      if (!data.secure_url) throw new Error("Cloudinary upload failed");
      set({ image_url: data.secure_url });
    } catch {
      toast.error("Не вдалося завантажити фото");
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => (dirty ? setAskClose(true) : onClose());

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || uploading) return;
    const addMore = e.nativeEvent.submitter?.value === "more";
    const { place, ...values } = form;
    const price = parsePrice(form.price);
    const found = {
      ...(!form.name.trim() && { name: "Вкажіть назву" }),
      ...(!categoryId && { category_id: "Виберіть категорію" }),
      ...(!price && { price: "Вкажіть ціну, наприклад 120" }),
    };
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      return document.getElementById(`dish-${firstError}`)?.focus();
    }

    const item = {
      ...values,
      name: form.name.trim(),
      category_id: categoryId,
      price,
      portion_size: form.portion_size.trim(),
      ingredients: form.ingredients.trim(),
      description: form.description.trim(),
    };
    // Без вибраного місця нова або перенесена страва стає останньою
    if (place !== null) item.ordering = place + 1;
    else if (!sameCategory) {
      item.ordering = Math.max(0, ...neighbours.map((el) => el.ordering)) + 1;
    }

    try {
      const saved = await (
        isNew
          ? createDish(item)
          : editDish({ id: dish.id, updatedMenuItem: item })
      ).unwrap();
      if (place !== null) {
        await saveOrder("menu", neighbours.toSpliced(place, 0, saved));
      }
      toast.success(isNew ? "Страву додано" : "Зміни збережено");
      if (!addMore) return onClose();

      const next = toForm({ category_id: categoryId });
      setInitial(next);
      setForm(next);
      nameRef.current?.focus();
    } catch {
      toast.error("Не вдалося зберегти. Перевірте інтернет і спробуйте ще раз");
    }
  };

  const error = (name) =>
    errors[name] && (
      <p role="alert" className="admin-error">
        {errors[name]}
      </p>
    );

  return (
    <>
      <Modal
        label={isNew ? "Нова страва" : "Редагування страви"}
        onClose={handleClose}
        className="w-[calc(100%-32px)] max-w-[720px] max-h-[calc(100dvh-32px)] rounded-2xl sm:w-full sm:max-w-none sm:h-[100dvh] sm:max-h-none sm:rounded-none"
      >
        <form onSubmit={handleSubmit} noValidate>
          <div className="sticky z-10 top-0 flex items-center justify-between gap-4 px-6 py-3 bg-darkLight border-b border-white/10 sm:px-5">
            <h2 className="text-xl font-bold">
              {isNew ? "Нова страва" : "Редагування страви"}
            </h2>
            <button
              type="button"
              aria-label="Закрити"
              onClick={handleClose}
              className="flex items-center justify-center w-11 h-11 -mr-2 text-2xl"
            >
              <MdClose />
            </button>
          </div>

          <div className="grid grid-cols-[220px_1fr] gap-6 p-6 sm:grid-cols-1 sm:p-5">
            <div className="flex flex-col gap-2">
              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  handleFile(e.dataTransfer.files[0]);
                }}
                className={`relative flex flex-col items-center justify-center gap-2 aspect-square overflow-hidden rounded-2xl border border-dashed text-center text-sm text-mute cursor-pointer duration-200 hover:border-primary focus-within:border-primary sm:aspect-video ${
                  dragging ? "border-primary bg-gray" : "border-mute/50 bg-dark"
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  aria-label="Фото страви"
                  disabled={uploading}
                  onChange={(e) => {
                    handleFile(e.target.files[0]);
                    e.target.value = "";
                  }}
                  className="sr-only"
                />
                {form.image_url ? (
                  <img
                    src={form.image_url}
                    alt="Фото страви"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <MdOutlineAddAPhoto className="text-3xl" />
                    <span className="px-4">
                      Натисніть або перетягніть фото сюди
                    </span>
                  </>
                )}
                {uploading && (
                  <span
                    role="status"
                    className="absolute inset-0 flex items-center justify-center bg-dark/80 text-white"
                  >
                    Завантажуємо…
                  </span>
                )}
              </label>
              {form.image_url && !uploading && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-mute">Натисніть, щоб замінити</span>
                  <button
                    type="button"
                    onClick={() => set({ image_url: null })}
                    className="min-h-[44px] underline underline-offset-4"
                  >
                    Прибрати
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 content-start">
              <div className="col-span-2">
                <label htmlFor="dish-name" className="admin-label block">
                  Назва
                </label>
                <input {...field("name")} ref={nameRef} maxLength={100} />
                {error("name")}
              </div>
              <div>
                <label htmlFor="dish-price" className="admin-label block">
                  Ціна, грн
                </label>
                <input {...field("price")} inputMode="decimal" />
                {error("price")}
              </div>
              <div>
                <label
                  htmlFor="dish-portion_size"
                  className="admin-label block"
                >
                  Порція
                </label>
                <input
                  {...field("portion_size")}
                  placeholder="250г/50г"
                  maxLength={100}
                />
              </div>
              <div className="col-span-2">
                <label htmlFor="dish-ingredients" className="admin-label block">
                  Інгредієнти через кому
                </label>
                <textarea {...field("ingredients")} rows={2} maxLength={500} />
              </div>
              <div className="col-span-2">
                <label htmlFor="dish-description" className="admin-label block">
                  Опис (необов&apos;язково, видно у вікні страви)
                </label>
                <textarea {...field("description")} rows={2} maxLength={500} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="dish-category_id" className="admin-label block">
                  Категорія
                </label>
                <select
                  {...field("category_id")}
                  onChange={(e) =>
                    set({ category_id: Number(e.target.value), place: null })
                  }
                >
                  <option value="" disabled>
                    Виберіть категорію
                  </option>
                  {categories.map((el) => (
                    <option key={el.id} value={el.id}>
                      {el.name.trim()}
                    </option>
                  ))}
                </select>
                {error("category_id")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="dish-place" className="admin-label block">
                  Місце у списку
                </label>
                <select
                  id="dish-place"
                  className="admin-input"
                  disabled={!categoryId}
                  value={form.place ?? currentPlace}
                  onChange={(e) => set({ place: Number(e.target.value) })}
                >
                  <option value={0}>На початку</option>
                  {neighbours.map((el, index) => (
                    <option key={el.id} value={index + 1}>
                      Після: {el.name.trim()}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-2 flex flex-wrap gap-x-8">
                <AdminToggle
                  label="В наявності"
                  checked={form.is_available}
                  onChange={(is_available) => set({ is_available })}
                />
                <AdminToggle
                  label="Новинка"
                  checked={form.is_new}
                  onChange={(is_new) => set({ is_new })}
                />
              </div>
            </div>
          </div>

          <div className="sticky z-10 bottom-0 flex flex-wrap justify-end gap-3 px-6 py-4 bg-darkLight border-t border-white/10 sm:px-5">
            {/* Першою в розмітці стоїть основна кнопка, щоб Enter натискав її */}
            <button
              disabled={saving || uploading}
              className="order-2 px-7 min-h-[48px] rounded-xl bg-primary text-white font-bold duration-200 hover:bg-primaryHover disabled:opacity-60 sm:flex-1"
            >
              {saving ? "Зберігаємо…" : "Зберегти"}
            </button>
            {isNew && (
              <button
                value="more"
                disabled={saving || uploading}
                className="order-1 px-5 min-h-[48px] rounded-xl bg-gray disabled:opacity-60 sm:flex-1"
              >
                Зберегти і додати ще
              </button>
            )}
          </div>
        </form>
      </Modal>
      {askClose && (
        <AdminConfirm
          title="Закрити без збереження?"
          text="Зміни в цій страві ще не збережено."
          action="Закрити"
          onConfirm={onClose}
          onClose={() => setAskClose(false)}
        />
      )}
    </>
  );
};

export default AdminDishForm;

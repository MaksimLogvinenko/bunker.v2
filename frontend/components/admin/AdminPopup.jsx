import React from "react";
//components
import Modal from "../Modal";
//img
import { MdClose } from "react-icons/md";

const AdminPopup = ({
  isMode,
  setShowPopup,
  createEditForm,
  handleChange,
  handleChangeFile,
  cetegoriesItems,
  loadingCategories,
  loadingCreateMenuItem,
  loadingEditMenuItem,
  setCreateEditForm,
  handleCreateMenuItem,
  handleEditMenuItem,
  uploading,
}) => {
  const isLoading = loadingCreateMenuItem || loadingEditMenuItem;

  return (
    <Modal
      label="Позиція меню"
      onClose={() => setShowPopup(false)}
      className="w-[calc(100%-32px)] max-w-[500px] max-h-[calc(100dvh-32px)] rounded-2xl"
    >
      <div className="flex flex-col gap-4 p-5">
        <button
          type="button"
          aria-label="Закрити"
          className="ml-auto text-2xl"
          onClick={() => setShowPopup(false)}
        >
          <MdClose />
        </button>
        <div className="flex flex-col text-sm">
          <label htmlFor="name">Заголовок</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            autoComplete="off"
            value={createEditForm.name}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="description">Опис</label>
          <input
            type="text"
            id="description"
            name="description"
            className="form-input"
            autoComplete="off"
            value={
              createEditForm.description === null
                ? ""
                : createEditForm.description
            }
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="price">Ціна</label>
          <input
            type="number"
            id="price"
            name="price"
            className="form-input"
            autoComplete="off"
            value={createEditForm.price}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="ingredients">Інгредієнти (через кому)</label>
          <input
            type="text"
            id="ingredients"
            name="ingredients"
            className="form-input"
            autoComplete="off"
            value={createEditForm.ingredients ?? ""}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="portion_size">Порція, грамування</label>
          <input
            type="text"
            id="portion_size"
            name="portion_size"
            className="form-input"
            autoComplete="off"
            value={
              createEditForm.portion_size === null
                ? ""
                : createEditForm.portion_size
            }
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="category_id">Категорія</label>
          <select
            name="category_id"
            id="category_id"
            className="form-input"
            value={createEditForm.category_id}
            onChange={handleChange}
          >
            <option
              value={0}
              disabled
              className="bg-transparent p-2 text-black"
            >
              -- Виберіть категорію --
            </option>
            {!loadingCategories &&
              cetegoriesItems?.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                  className="bg-transparent p-2 text-black"
                >
                  {item.name}
                </option>
              ))}
          </select>
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="image_url">Картинка</label>
          <input
            type="file"
            id="image_url"
            name="image_url"
            className="form-input"
            accept="image/*"
            onChange={handleChangeFile}
          />
          {uploading && <p className="mt-1">Завантажуємо фото…</p>}
          {!uploading && createEditForm.image_url && (
            <img
              src={createEditForm.image_url}
              alt="Поточне фото"
              className="w-24 h-24 mt-2 object-cover rounded-lg"
            />
          )}
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="ordering">Позиція у списку</label>
          <input
            type="number"
            id="ordering"
            name="ordering"
            className="form-input"
            autoComplete="off"
            value={createEditForm.ordering}
            onChange={handleChange}
          />
        </div>
        <div className="flex items-center gap-5 text-sm">
          <label htmlFor="is_new">Новинка</label>
          <input
            type="checkbox"
            id="is_new"
            name="is_new"
            checked={createEditForm.is_new}
            onChange={(e) =>
              setCreateEditForm((prev) => ({
                ...prev,
                is_new: e.target.checked,
              }))
            }
          />
          <label htmlFor="is_available">Є в наявності</label>
          <input
            type="checkbox"
            id="is_available"
            name="is_available"
            checked={createEditForm.is_available}
            onChange={(e) =>
              setCreateEditForm((prev) => ({
                ...prev,
                is_available: e.target.checked,
              }))
            }
          />
        </div>
        <button
          type="button"
          disabled={isLoading || uploading}
          onClick={() =>
            isMode === "add"
              ? handleCreateMenuItem()
              : handleEditMenuItem(createEditForm.id)
          }
          className="btn-primary"
        >
          {isLoading ? "Збереження..." : "Зберегти"}
        </button>
      </div>
    </Modal>
  );
};

export default AdminPopup;

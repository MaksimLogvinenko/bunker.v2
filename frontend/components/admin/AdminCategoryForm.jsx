import React from "react";
import { toast } from "react-toastify";
//api
import {
  useCreateCategorieItemMutation,
  useEditCategorieItemMutation,
} from "@/store/api";
//components
import Modal from "../Modal";

// category без id означає нову категорію
const AdminCategoryForm = ({ category, nextOrdering, onClose }) => {
  const isNew = !category.id;
  const [name, setName] = React.useState(category.name ?? "");
  const [createCategory, creating] = useCreateCategorieItemMutation();
  const [editCategory, editing] = useEditCategorieItemMutation();
  const saving = creating.isLoading || editing.isLoading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value = name.trim();
    if (!value) return toast.error("Вкажіть назву категорії");

    try {
      await (
        isNew
          ? createCategory({ name: value, ordering: nextOrdering })
          : editCategory({
              id: category.id,
              updatedCategorieItem: { name: value },
            })
      ).unwrap();
      toast.success(isNew ? "Категорію додано" : "Категорію змінено");
      onClose();
    } catch {
      toast.error("Не вдалося зберегти категорію");
    }
  };

  return (
    <Modal
      label={isNew ? "Нова категорія" : "Назва категорії"}
      onClose={onClose}
      className="w-[calc(100%-32px)] max-w-[440px] rounded-2xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col p-6 sm:p-5">
        <label htmlFor="category-name" className="mb-3 text-xl font-bold">
          {isNew ? "Нова категорія" : "Назва категорії"}
        </label>
        <input
          id="category-name"
          className="admin-input mb-6"
          autoComplete="off"
          autoFocus
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 min-h-[44px] rounded-xl bg-gray"
          >
            Скасувати
          </button>
          <button
            disabled={saving}
            className="px-5 min-h-[44px] rounded-xl bg-primary text-white font-bold disabled:opacity-60"
          >
            {saving ? "Зберігаємо…" : "Зберегти"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AdminCategoryForm;

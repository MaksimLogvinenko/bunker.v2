import React from "react";
//components
import Modal from "../Modal";
//img
import { MdClose } from "react-icons/md";

const AdminCategoriesPopup = ({
  isMode,
  createCategorieForm,
  setShowCategoriePopup,
  loadingcCeateCategorieItem,
  loadingEditCategorieItem,
  handleChangeCategorie,
  handleCreateCategorieItem,
  handleEditCategorieItem,
}) => {
  const isLoading = loadingcCeateCategorieItem || loadingEditCategorieItem;

  return (
    <Modal
      label="Категорія"
      onClose={() => setShowCategoriePopup(false)}
      className="w-[calc(100%-32px)] max-w-[500px] rounded-2xl"
    >
      <div className="flex flex-col gap-4 p-5">
        <button
          type="button"
          aria-label="Закрити"
          className="ml-auto text-2xl"
          onClick={() => setShowCategoriePopup(false)}
        >
          <MdClose />
        </button>
        <div className="flex flex-col text-sm">
          <label htmlFor="name">
            {isMode === "add" ? "Нова категорія" : "Назва категорії"}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            autoComplete="off"
            value={createCategorieForm.name}
            onChange={handleChangeCategorie}
          />
        </div>
        <div className="flex flex-col text-sm">
          <label htmlFor="ordering">Позиція у списку</label>
          <input
            type="number"
            id="ordering"
            name="ordering"
            className="form-input"
            autoComplete="off"
            value={createCategorieForm.ordering}
            onChange={handleChangeCategorie}
          />
        </div>

        <button
          type="button"
          disabled={isLoading}
          className="btn-primary"
          onClick={() =>
            isMode === "add"
              ? handleCreateCategorieItem()
              : handleEditCategorieItem(createCategorieForm.id)
          }
        >
          {isLoading ? "Збереження..." : "Зберегти"}
        </button>
      </div>
    </Modal>
  );
};

export default AdminCategoriesPopup;

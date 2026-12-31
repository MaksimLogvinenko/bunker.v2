import React from "react";
//img
import { MdClose, MdEdit } from "react-icons/md";

const AdminCategoriesList = ({
  setIsMode,
  cetegoriesItems,
  loadingCategories,
  handleDeleteCategorieItem,
  setCreateCategorieForm,
  setShowCategoriePopup,
}) => {
  const handleEditCategorie = (item) => {
    setCreateCategorieForm(item);
    setShowCategoriePopup(true);
  };

  return (
    <div className="flex items-center flex-wrap gap-3 mt-5">
      {!loadingCategories &&
        cetegoriesItems?.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-2 bg-gray rounded-lg p-2"
          >
            <span>{item.name}</span>
            <button
              type="button"
              aria-label={`Редагувати: ${item.name}`}
              className="bg-darkLight p-2 rounded-lg"
              onClick={() => {
                setIsMode("edit");
                handleEditCategorie(item);
              }}
            >
              <MdEdit />
            </button>
            <button
              type="button"
              aria-label={`Видалити: ${item.name}`}
              className="bg-red p-2 rounded-lg"
              onClick={() => {
                if (window.confirm("Видалити категорію разом зі стравами ?")) {
                  handleDeleteCategorieItem(item.id);
                }
              }}
            >
              <MdClose />
            </button>
          </div>
        ))}
    </div>
  );
};

export default AdminCategoriesList;

import React from "react";
import Image from "next/image";
//img
import { MdDelete } from "react-icons/md";
import NoPhoto from "../../assets/img/menu/nophoto.jpg";

const AdminCardItem = ({
  setIsMode,
  item,
  setShowPopup,
  setCreateEditForm,
  handleDeleteMenuItem,
}) => {
  const handleEditClick = () => {
    setIsMode("edit");
    setCreateEditForm(item);
    setShowPopup(true);
  };

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-lg border border-gray ${
        item.is_available ? "" : "opacity-50"
      }`}
    >
      <Image
        src={item.image_url || NoPhoto}
        alt={`Кафе Bunker - ${item.name} | місто Фастів`}
        // placeholder="blur"
        className="w-full h-[150px] object-cover object-center"
        width={300}
        height={300}
      />
      <div className="flex flex-col flex-1 p-3">
        <h2 className="text-sm mb-2">
          {item.name} {!item.is_available && "(приховано)"}
        </h2>
        <div className="flex items-center gap-2 mt-auto">
          <button
            type="button"
            onClick={handleEditClick}
            className="flex items-center justify-center text-sm p-2 rounded-lg bg-darkLight w-full"
          >
            Редагувати
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Видалити позицію ?")) {
                handleDeleteMenuItem(item.id);
              }
            }}
            aria-label={`Видалити: ${item.name}`}
            className="flex items-center justify-center text-sm p-2 rounded-lg bg-red"
          >
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminCardItem;

import React from "react";
import Image from "next/image";
import { parsePrice } from "@/helpers/format";
//components
import AdminToggle from "./AdminToggle";
//img
import {
  MdArrowDownward,
  MdArrowUpward,
  MdContentCopy,
  MdDeleteOutline,
  MdEdit,
  MdOutlineAddAPhoto,
} from "react-icons/md";

export const iconButton =
  "flex items-center justify-center w-11 h-11 rounded-xl text-xl duration-200 hover:bg-gray disabled:opacity-30 disabled:pointer-events-none";

// Ціна зберігається по Enter або коли поле втрачає фокус, Esc повертає стару
const PriceInput = ({ item, onSave }) => {
  const [value, setValue] = React.useState(null);
  const invalid = value !== null && !parsePrice(value);

  const handleBlur = () => {
    const price = parsePrice(value ?? "");
    if (price && price !== item.price) onSave(price);
    setValue(null);
  };

  return (
    <label className="flex items-center gap-2 text-sm">
      <input
        inputMode="decimal"
        autoComplete="off"
        aria-label={`Ціна: ${item.name.trim()}`}
        aria-invalid={invalid}
        value={value ?? String(item.price)}
        onFocus={(e) => e.target.select()}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
          if (e.key === "Escape") setValue(null);
        }}
        className="w-20 min-h-[44px] px-3 rounded-xl bg-dark border border-gray text-base font-bold text-right focus:border-primary focus:outline-none aria-[invalid=true]:border-red"
      />
      грн
    </label>
  );
};

const AdminDishRow = ({
  item,
  canMove,
  isFirst,
  isLast,
  onMove,
  onPatch,
  onEdit,
  onCopy,
  onDelete,
}) => {
  const name = item.name.trim();

  return (
    <li className="flex items-center gap-x-5 gap-y-1 p-3 border-b border-white/10 last:border-0 lg:flex-wrap">
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Редагувати: ${name}`}
        className={`group flex items-center flex-1 gap-4 min-w-0 text-left rounded-xl lg:basis-full ${
          item.is_available ? "" : "opacity-50"
        }`}
      >
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt=""
            width={112}
            height={112}
            className="shrink-0 w-14 h-14 object-cover rounded-xl"
          />
        ) : (
          <span className="shrink-0 flex items-center justify-center w-14 h-14 rounded-xl border border-dashed border-mute/50 text-xl text-mute">
            <MdOutlineAddAPhoto />
          </span>
        )}
        <span className="min-w-0">
          <span className="block font-bold break-words group-hover:text-primary">
            {name}
          </span>
          <span className="block text-sm text-mute truncate">
            {[item.portion_size, item.ingredients].filter(Boolean).join(" · ")}
          </span>
        </span>
      </button>
      <PriceInput item={item} onSave={(price) => onPatch({ price })} />
      <AdminToggle
        label="В наявності"
        aria-label={`В наявності: ${name}`}
        checked={item.is_available}
        onChange={(is_available) => onPatch({ is_available })}
      />
      <AdminToggle
        label="Новинка"
        aria-label={`Новинка: ${name}`}
        checked={item.is_new}
        onChange={(is_new) => onPatch({ is_new })}
      />
      <div className="flex lg:ml-auto">
        {canMove && (
          <>
            <button
              type="button"
              title="Вище"
              aria-label={`Вище: ${name}`}
              disabled={isFirst}
              onClick={() => onMove(-1)}
              className={iconButton}
            >
              <MdArrowUpward />
            </button>
            <button
              type="button"
              title="Нижче"
              aria-label={`Нижче: ${name}`}
              disabled={isLast}
              onClick={() => onMove(1)}
              className={iconButton}
            >
              <MdArrowDownward />
            </button>
          </>
        )}
        <button
          type="button"
          title="Редагувати"
          aria-label={`Відкрити форму: ${name}`}
          onClick={onEdit}
          className={`${iconButton} sm:hidden`}
        >
          <MdEdit />
        </button>
        <button
          type="button"
          title="Створити копію"
          aria-label={`Створити копію: ${name}`}
          onClick={onCopy}
          className={iconButton}
        >
          <MdContentCopy />
        </button>
        <button
          type="button"
          title="Видалити"
          aria-label={`Видалити: ${name}`}
          onClick={onDelete}
          className={`${iconButton} hover:bg-red`}
        >
          <MdDeleteOutline />
        </button>
      </div>
    </li>
  );
};

export default AdminDishRow;

"use client";
import React from "react";
import { toast } from "react-toastify";
import { formatPrice, plural } from "@/helpers/format";
import { freeDeliveryFrom, phone, social } from "@/helpers/variebles";
import Modal from "./Modal";
import { HiX } from "react-icons/hi";

// Список обраних страв: показати офіціанту, продиктувати або надіслати у Viber
const MenuOrder = ({ items, list, onClear, renderCounter }) => {
  const [open, setOpen] = React.useState(false);

  if (!items.length) return null;

  const count = items.reduce((sum, el) => sum + list[el.id], 0);
  const total = items.reduce((sum, el) => sum + list[el.id] * el.price, 0);
  const left = freeDeliveryFrom - total;

  const copyList = async () => {
    const text = [
      "Вітаю! Хочу замовити:",
      ...items.map(
        (el) =>
          `${el.name.trim()} × ${list[el.id]} = ${formatPrice(
            el.price * list[el.id],
          )}`,
      ),
      `Разом: ${formatPrice(total)}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      toast.success("Список скопійовано, вставте його у чат Viber");
    } catch {
      toast.error("Не вдалося скопіювати список");
    }
  };

  return (
    <>
      <div className="fixed z-20 inset-x-0 bottom-5 flex justify-center px-5 pointer-events-none">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-primary pointer-events-auto shadow-[0_8px_30px_rgb(0_0_0/0.5)] sm:w-full"
        >
          Мій список: {count} {plural(count, "позиція", "позиції", "позицій")},{" "}
          {formatPrice(total)}
        </button>
      </div>

      {open && (
        <Modal
          label="Мій список"
          onClose={() => setOpen(false)}
          className="w-[calc(100%-32px)] max-w-[560px] max-h-[calc(100dvh-32px)] rounded-3xl"
        >
          <div className="p-7 sm:p-5">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-display font-bold text-2xl sm:text-xl">
                Мій список
              </h2>
              <button
                type="button"
                aria-label="Закрити"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center w-11 h-11 rounded-full bg-gray text-xl"
              >
                <HiX />
              </button>
            </div>
            <ul>
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 py-3 border-b border-white/15"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-bold break-words">{item.name.trim()}</p>
                    <p className="text-sm text-mute">
                      {formatPrice(item.price * list[item.id])}
                    </p>
                  </div>
                  {renderCounter(item)}
                </li>
              ))}
            </ul>

            <p className="flex justify-between gap-4 mt-5 text-xl font-bold">
              <span>Разом</span>
              <span>{formatPrice(total)}</span>
            </p>
            <div className="h-2 mt-4 rounded-full bg-gray overflow-hidden">
              <div
                className="h-full rounded-full bg-violet duration-300"
                style={{
                  width: `${Math.min(100, (total / freeDeliveryFrom) * 100)}%`,
                }}
              />
            </div>
            <p className="mt-2 text-sm text-mute">
              {left > 0
                ? `До безкоштовної доставки ще ${formatPrice(left)}`
                : "Доставка для вас безкоштовна"}
            </p>

            <div className="flex flex-col gap-3 mt-6">
              <a href={phone.href} className="btn-primary">
                Замовити за телефоном
              </a>
              <a href={social.viber} onClick={copyList} className="btn-ghost">
                Скопіювати список і відкрити Viber
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onClear();
                }}
                className="min-h-[44px] text-mute underline underline-offset-4"
              >
                Очистити список
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default MenuOrder;

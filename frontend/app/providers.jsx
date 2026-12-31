"use client";

import React from "react";
import { Provider } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import { store } from "@/store";

// Модальні вікна живуть у top layer браузера. Щоб сповіщення були над ними,
// тримаємо їх у popover і піднімаємо нагору з кожним новим повідомленням
const Toaster = () => {
  const ref = React.useRef(null);

  React.useEffect(
    () =>
      toast.onChange(({ status }) => {
        const el = ref.current;
        if (status !== "added" || !el?.showPopover) return;
        if (el.matches(":popover-open")) el.hidePopover();
        el.showPopover();
      }),
    [],
  );

  return (
    <div
      ref={ref}
      popover="manual"
      className="block w-0 h-0 p-0 border-0 bg-transparent overflow-visible"
    >
      <ToastContainer theme="dark" position="top-center" autoClose={4000} />
    </div>
  );
};

export function Providers({ children }) {
  return (
    <Provider store={store}>
      {children}
      <Toaster />
    </Provider>
  );
}

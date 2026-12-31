"use client";
import React from "react";

// Нативний <dialog>: Esc, фокус і блокування фону працюють самі
// open потрібен вікнам, що лишаються на сторінці заради анімації закриття
const Modal = ({
  open = true,
  onClose,
  label,
  className = "",
  children,
  ...rest
}) => {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const dialog = ref.current;
    if (!open) return;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        // Другий Esc поспіль браузер не дає скасувати: відкриваємо вікно знову
        // і питаємо сторінку, чи можна закрити
        if (!open || ref.current?.open !== false) return;
        ref.current.showModal();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`m-auto p-0 text-white bg-darkLight ${className}`}
      {...rest}
    >
      {children}
    </dialog>
  );
};

export default Modal;

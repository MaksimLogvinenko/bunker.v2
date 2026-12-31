"use client";
import React from "react";

// Нативний <dialog>: Esc, фокус і блокування фону працюють самі
const Modal = ({ onClose, label, className = "", children, ...rest }) => {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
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

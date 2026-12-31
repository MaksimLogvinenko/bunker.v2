import React from "react";
//components
import Modal from "../Modal";

const AdminConfirm = ({ title, text, action, onConfirm, onClose }) => (
  <Modal
    label={title}
    onClose={onClose}
    className="w-[calc(100%-32px)] max-w-[440px] rounded-2xl"
  >
    <div className="p-6 sm:p-5">
      <h2 className="mb-3 text-xl font-bold break-words">{title}</h2>
      <p className="mb-6 text-mute">{text}</p>
      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="px-5 min-h-[44px] rounded-xl bg-gray duration-200 hover:bg-gray/70"
        >
          Скасувати
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onConfirm();
          }}
          className="px-5 min-h-[44px] rounded-xl bg-red font-bold duration-200 hover:bg-red/80"
        >
          {action}
        </button>
      </div>
    </div>
  </Modal>
);

export default AdminConfirm;

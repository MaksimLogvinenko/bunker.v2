import React from "react";

const AdminToggle = ({ label, checked, onChange, ...rest }) => (
  <label className="inline-flex items-center gap-2 min-h-[44px] text-sm cursor-pointer select-none">
    <input
      type="checkbox"
      role="switch"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="peer sr-only"
      {...rest}
    />
    <span
      aria-hidden="true"
      className="shrink-0 w-10 h-6 p-1 rounded-full bg-gray duration-200 after:block after:w-4 after:h-4 after:rounded-full after:bg-white after:duration-200 peer-checked:bg-primary peer-checked:after:translate-x-4 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
    />
    {label}
  </label>
);

export default AdminToggle;

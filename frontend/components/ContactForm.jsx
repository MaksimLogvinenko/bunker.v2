"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Field = ({ id, label, error, children }) => (
  <div className="flex flex-col mb-5">
    <label htmlFor={id} className="form-label">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="form-error">
        {error.message}
      </p>
    )}
  </div>
);

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const field = (id, rules) => ({
    id,
    ...register(id, rules),
    "aria-invalid": Boolean(errors[id]),
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
    className: `form-input ${errors[id] ? "!border-[#ff9b9b]" : ""}`,
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch("/api/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);

      toast.success("Відгук відправлено. Дякуємо!");
      reset();
    } catch (error) {
      console.error("Помилка відправки відгуку:", error);
      toast.error("Не вдалося відправити відгук. Спробуйте пізніше");
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Field id="name" label="Ім'я" error={errors.name}>
        <input
          type="text"
          autoComplete="name"
          maxLength={100}
          {...field("name", {
            required: "Вкажіть ім'я",
            validate: (v) => v.trim().length >= 2 || "Занадто коротке ім'я",
          })}
        />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          maxLength={200}
          {...field("email", {
            required: "Вкажіть email",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Перевірте email, наприклад name@gmail.com",
            },
          })}
        />
      </Field>
      <Field id="message" label="Відгук" error={errors.message}>
        <textarea
          rows={5}
          maxLength={2000}
          {...field("message", {
            required: "Напишіть кілька слів",
            validate: (v) =>
              v.trim().length >= 5 || "Напишіть трохи більше, від 5 символів",
          })}
        />
      </Field>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary sm:w-full"
      >
        {isSubmitting ? "Відправляємо…" : "Залишити відгук"}
      </button>
    </form>
  );
};

export default ContactForm;

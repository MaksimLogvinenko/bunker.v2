"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("/api/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);

      toast.success("Коментар відправлено. Дякуємо за відгук");
      reset();
    } catch (error) {
      console.error("Помилка відправки відгуку:", error);
      toast.error("Помилка. Спробуйте пізніше");
    }
  };

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-[400px] mx-auto rounded-md bg-darkLight p-8"
      >
        <div className="relative flex flex-col mb-4">
          <label htmlFor="name" className="form-label">
            Ім'я та прізвище
          </label>
          <input
            type="text"
            id="name"
            className={`${
              errors?.name ? "border-[red]" : "border-transparent"
            } form-input`}
            maxLength={100}
            {...register("name", {
              required: true,
              validate: { short: (v) => v.trim().length >= 2 },
            })}
            aria-invalid={errors.name ? "true" : "false"}
          />
          {errors.name?.type === "required" && (
            <p role="alert" className="form-error">
              Обов'язкове поле
            </p>
          )}
          {errors.name?.type === "short" && (
            <p role="alert" className="form-error">
              Занадто коротке ім'я та прізвище
            </p>
          )}
        </div>

        <div className="relative flex flex-col mb-4">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            id="email"
            className={`${
              errors?.email ? "border-[red]" : "border-transparent"
            } form-input`}
            maxLength={200}
            {...register("email", {
              required: true,
              pattern: /^\S+@\S+\.\S+$/,
            })}
            aria-invalid={errors.email ? "true" : "false"}
          />
          {errors.email?.type === "required" && (
            <p role="alert" className="form-error">
              Обов'язкове поле
            </p>
          )}
          {errors.email?.type === "pattern" && (
            <p role="alert" className="form-error">
              Введіть коректний email
            </p>
          )}
        </div>

        <div className="relative flex flex-col">
          <label htmlFor="message" className="form-label">
            Залиште відгук
          </label>
          <textarea
            id="message"
            rows={4}
            className={`${
              errors?.message ? "border-[red]" : "border-transparent"
            } form-input resize-none`}
            maxLength={2000}
            {...register("message", {
              required: true,
              validate: { short: (v) => v.trim().length >= 5 },
            })}
            aria-invalid={errors.message ? "true" : "false"}
          />
          {errors.message?.type === "required" && (
            <p role="alert" className="form-error">
              Обов'язкове поле
            </p>
          )}
          {errors.message?.type === "short" && (
            <p role="alert" className="form-error">
              Введіть більше символів
            </p>
          )}
        </div>

        {/* Пастка для ботів: люди цього поля не бачать */}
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
          className="btn-primary mt-5"
        >
          {isSubmitting ? "Відправляється..." : "Залишити відгук"}
        </button>
      </form>
    </>
  );
};

export default ContactForm;

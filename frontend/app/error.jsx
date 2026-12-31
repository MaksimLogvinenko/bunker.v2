"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="container flex flex-col items-center justify-center text-center min-h-[80vh] pt-[180px] pb-16">
      <h1 className="title-section mb-5">Щось пішло не так</h1>
      <p className="mb-8">Спробуйте оновити сторінку.</p>
      <button
        type="button"
        className="btn-primary max-w-[260px]"
        onClick={() => reset()}
      >
        Спробувати ще раз
      </button>
    </main>
  );
}

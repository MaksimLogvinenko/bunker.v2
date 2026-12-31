"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="container flex flex-col items-start justify-center min-h-[80svh] pt-28 pb-16">
      <h1 className="title-page mb-5">Щось пішло не так</h1>
      <p className="text-lg mb-8">Спробуйте оновити сторінку.</p>
      <button type="button" className="btn-primary" onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </main>
  );
}

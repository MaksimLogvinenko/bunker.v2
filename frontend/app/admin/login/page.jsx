"use client";

import { useState } from "react";
import { useLoginMutation } from "@/store/api";
import { useDispatch } from "react-redux";
import { setToken } from "@/store/authSlice";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await login({ username, password }).unwrap();
      dispatch(setToken(response.access_token));
      router.push("/admin");
    } catch (err) {
      setError(
        err?.status === 401
          ? "Невірний логін або пароль"
          : "Сервер не відповідає. Спробуйте пізніше"
      );
    }
  };

  return (
    <main className="container flex items-center justify-center min-h-[80svh] pt-[180px] pb-16">
      <form
        onSubmit={handleLogin}
        className="flex flex-col w-full max-w-[400px]"
      >
        <h1 className="title-section mb-7">Вхід</h1>
        <label htmlFor="username" className="admin-label">
          Логін
        </label>
        <input
          type="text"
          id="username"
          className="admin-input mb-4"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <label htmlFor="password" className="admin-label">
          Пароль
        </label>
        <input
          type="password"
          id="password"
          className="admin-input"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p role="alert" className="admin-error min-h-[24px]">
          {error}
        </p>
        <button className="btn-primary mt-3" disabled={isLoading}>
          {isLoading ? "Входимо…" : "Увійти"}
        </button>
      </form>
    </main>
  );
}

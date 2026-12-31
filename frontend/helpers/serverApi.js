import { API_URL } from "./variebles";

const load = async (path) => {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    // Сторінка відкриється і без меню: клієнт повторить запит сам
    return null;
  }
};

export const loadMenu = () => load("v1/menu-items/?limit=1000");
export const loadCategories = () => load("v1/categories/");

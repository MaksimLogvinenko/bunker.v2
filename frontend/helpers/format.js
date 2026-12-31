export const formatPrice = (value) =>
  `${Number(value).toLocaleString("uk-UA", { maximumFractionDigits: 2 })} грн`;

// Приймає і "120,50", і "120.50". Для некоректної ціни повертає 0
export const parsePrice = (value) => {
  const price = Number(String(value).trim().replace(",", "."));
  return price > 0 && price < 1e6 ? Math.round(price * 100) / 100 : 0;
};

export const plural = (n, one, few, many) => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
};

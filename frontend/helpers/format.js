export const formatPrice = (value) =>
  `${Number(value).toLocaleString("uk-UA", { maximumFractionDigits: 2 })} грн`;

export const plural = (n, one, few, many) => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
};

const host =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const siteUrl = host.replace(/\/$/, "");

export const siteDescription =
  "Бункер кафе у Фастові: локальний бар з іграми, живими розмовами, смачною і зрозумілою їжею та фірмовими настоянками. Щодня 11:00–23:00, вул. Івана Ступака, 23.";

export const pageMeta = (title, path, description = siteDescription) => ({
  title,
  description,
  alternates: { canonical: path },
});

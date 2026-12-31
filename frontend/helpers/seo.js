const host =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const siteUrl = host.replace(/\/$/, "");

export const siteDescription =
  "Бункер кафе у Фастові – це місце, де все по-справжньому! Твій локальний бар, де ігри, живі розмови та сміливий дизайн створюють атмосферу, що чіпляє з перших секунд. 'Бункер' – це не просто назва: вона про твій простір для відпочинку і про стіни, що дарували захист у найважчі періоди, і вистояли попри складнощі. Ми сильніші, ніж будь-коли, і готові стати твоєю новою точкою збору. Приєднуйся до руху!";

export const pageMeta = (title, path, description = siteDescription) => ({
  title,
  description,
  alternates: { canonical: path },
});

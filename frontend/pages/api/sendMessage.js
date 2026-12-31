const clean = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }

  const body = req.body ?? {};

  // Приховане поле заповнюють лише боти: відповідаємо успіхом і нічого не шлемо
  if (body.website) return res.status(200).json({ success: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 2000);

  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 5) {
    return res.status(400).json({ success: false, error: "Invalid data" });
  }

  const { BOT_TOKEN, CHAT_ID } = process.env;
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error("sendMessage: BOT_TOKEN or CHAT_ID is not set");
    return res.status(500).json({ success: false });
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: `Ім'я: ${name}\nEmail: ${email}\nВідгук: ${message}`,
        }),
        signal: AbortSignal.timeout(8000),
      }
    );

    if (response.ok) return res.status(200).json({ success: true });

    const data = await response.json();
    console.error("sendMessage: Telegram error", data.description);
  } catch (error) {
    console.error("sendMessage: request failed", error.name);
  }

  return res.status(502).json({ success: false });
}

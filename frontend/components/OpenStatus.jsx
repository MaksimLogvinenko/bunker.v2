"use client";
import React from "react";
import { hours } from "@/helpers/variebles";

const kyivHour = () =>
  Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "Europe/Kiev",
    }).format(new Date()),
  );

const OpenStatus = () => {
  // На сервері статус невідомий, тому спершу показуємо лише графік
  const [hour, setHour] = React.useState(null);

  React.useEffect(() => {
    const update = () => setHour(kyivHour());
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  const isOpen = hour !== null && hour >= hours.open && hour < hours.close;

  let text = hours.title;
  if (hour !== null) {
    text = isOpen
      ? `Зараз відчинено, чекаємо до ${hours.close}:00`
      : `Зараз зачинено, відчиняємось об ${hours.open}:00`;
  }

  return (
    <p className="inline-flex items-center gap-3 text-base">
      <span
        className={`w-2.5 h-2.5 shrink-0 rounded-full ${
          isOpen ? "bg-[#5ee08a]" : "bg-mute"
        }`}
      />
      {text}
    </p>
  );
};

export default OpenStatus;

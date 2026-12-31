"use client";
import React from "react";
import { directionsUrl } from "@/helpers/variebles";

const hasMapbox = Boolean(process.env.NEXT_PUBLIC_MAPBOX_TOKEN);
// Скільки чекаємо на карту, перш ніж показати запасний варіант
const TIMEOUT = 6000;

// Карта важка, тому вантажимо її заздалегідь, але не разом зі сторінкою
const LazyMap = () => {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  const [provider, setProvider] = React.useState(
    hasMapbox ? "mapbox" : "google",
  );
  const [MapBox, setMapBox] = React.useState(null);
  // loading | ready | slow
  const [status, setStatus] = React.useState("loading");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: "800px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const onReady = React.useCallback(() => setStatus("ready"), []);
  const onFail = React.useCallback(() => setProvider("google"), []);

  React.useEffect(() => {
    if (!visible || provider !== "mapbox") return;
    import("./MapBox")
      .then((module) => setMapBox(() => module.default))
      .catch(onFail);
  }, [visible, provider, onFail]);

  // Mapbox не відповів: беремо карту Google. Не відповів і Google: посилання
  React.useEffect(() => {
    if (!visible || status !== "loading") return;
    const timer = setTimeout(
      () => (provider === "mapbox" ? onFail() : setStatus("slow")),
      TIMEOUT,
    );
    return () => clearTimeout(timer);
  }, [visible, provider, status, onFail]);

  return (
    <div
      ref={ref}
      className={`relative w-full h-full ${status === "loading" ? "skeleton" : "bg-darkLight"}`}
    >
      {status === "slow" && (
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute inset-0 flex items-center justify-center p-4 text-center underline"
        >
          Відкрити карту в Google Maps
        </a>
      )}
      {visible && provider === "mapbox" && MapBox && (
        <MapBox onReady={onReady} onFail={onFail} />
      )}
      {visible && provider === "google" && (
        <iframe
          title="Bunker Cafe на карті"
          src="https://www.google.com/maps?q=50.0821347,29.9233664&z=16&output=embed"
          onLoad={onReady}
          className={`relative w-full h-full border-0 ${status === "ready" ? "" : "opacity-0 pointer-events-none"}`}
        />
      )}
    </div>
  );
};

export default LazyMap;

"use client";
import React from "react";
import dynamic from "next/dynamic";

const MapBox = dynamic(() => import("./MapBox"), { ssr: false });

// Mapbox важкий, тому вантажимо його лише коли карта вже поруч
const LazyMap = () => {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: "300px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-full bg-darkLight">
      {visible &&
        (process.env.NEXT_PUBLIC_MAPBOX_TOKEN ? (
          <MapBox />
        ) : (
          // Без токена Mapbox показуємо звичайну карту Google
          <iframe
            title="Bunker Cafe на карті"
            src="https://www.google.com/maps?q=50.0821347,29.9233664&z=16&output=embed"
            className="relative w-full h-full border-0"
          />
        ))}
    </div>
  );
};

export default LazyMap;

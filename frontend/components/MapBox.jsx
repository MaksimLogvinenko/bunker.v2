"use client";
import React from "react";
import mapboxgl from "mapbox-gl";
//styles
import "mapbox-gl/dist/mapbox-gl.css";
//img
import MarkerImg from "@/assets/img/pin.png";

const position = [29.92335914220719, 50.082168169079644];

const MapBox = ({ onReady, onFail }) => {
  const ref = React.useRef(null);

  React.useEffect(() => {
    // Без WebGL карта Mapbox не намалюється
    if (!mapboxgl.supported()) {
      onFail();
      return;
    }
    const map = new mapboxgl.Map({
      accessToken: process.env.NEXT_PUBLIC_MAPBOX_TOKEN,
      container: ref.current,
      style: "mapbox://styles/mapbox/dark-v10",
      center: position,
      zoom: 14,
      cooperativeGestures: true,
    });
    // Стиль завантажено: карту вже видно, решта домальовується сама
    let loaded = false;
    map.once("style.load", () => {
      loaded = true;
      onReady();
    });
    map.on("error", () => !loaded && onFail());
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }));

    const pin = document.createElement("img");
    pin.src = MarkerImg.src;
    pin.alt = "Bunker Cafe Фастів";
    pin.width = 38;
    pin.height = 52;
    new mapboxgl.Marker({ element: pin, anchor: "bottom" })
      .setLngLat(position)
      .addTo(map);

    return () => map.remove();
  }, [onReady, onFail]);

  return <div ref={ref} className="w-full h-full" />;
};

export default MapBox;

"use client";
import React from "react";
import { createPortal } from "react-dom";
import mapboxgl from "mapbox-gl";
import { directionsUrl } from "@/helpers/variebles";
//styles
import "mapbox-gl/dist/mapbox-gl.css";
//img
import MarkerImg from "@/assets/img/pin.png";

const position = [29.92335914220719, 50.082168169079644];

const MapBox = () => {
  const ref = React.useRef(null);
  const [marker, setMarker] = React.useState(null);
  const [showLink, setShowLink] = React.useState(false);

  React.useEffect(() => {
    const map = new mapboxgl.Map({
      accessToken: process.env.NEXT_PUBLIC_MAPBOX_TOKEN,
      container: ref.current,
      style: "mapbox://styles/mapbox/dark-v10",
      center: position,
      zoom: 13,
      // щоб сторінку можна було прокрутити, коли палець або курсор на карті
      cooperativeGestures: true,
    });
    const element = document.createElement("div");
    new mapboxgl.Marker({ element, anchor: "bottom" })
      .setLngLat(position)
      .addTo(map);
    setMarker(element);

    return () => map.remove();
  }, []);

  return (
    <>
      <div ref={ref} className="w-full h-full" />
      {marker &&
        createPortal(
          <div className="relative w-[150px] h-[50px]">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className={`${
                showLink ? "opacity-100 visible" : "opacity-0 invisible"
              } absolute w-max left-1/2 -top-10 -translate-x-1/2 duration-300 p-2 rounded-md bg-darkLight`}
            >
              Прокласти шлях
            </a>
            <button
              type="button"
              aria-label="Bunker Cafe Фастів: показати маршрут"
              aria-expanded={showLink}
              onClick={() => setShowLink(!showLink)}
              className="w-full h-full bg-no-repeat bg-center bg-contain"
              style={{ backgroundImage: `url(${MarkerImg.src})` }}
            />
          </div>,
          marker,
        )}
    </>
  );
};

export default MapBox;

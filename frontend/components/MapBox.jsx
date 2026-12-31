"use client";
import React from "react";
import Image from "next/image";
import Map, { Marker, NavigationControl } from "react-map-gl";
//styles
import "mapbox-gl/dist/mapbox-gl.css";
//img
import MarkerImg from "@/assets/img/pin.png";

const position = {
  longitude: 29.92335914220719,
  latitude: 50.082168169079644,
};

const MapBox = () => (
  <Map
    mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
    initialViewState={{ ...position, zoom: 14 }}
    mapStyle="mapbox://styles/mapbox/dark-v10"
    cooperativeGestures
  >
    <NavigationControl showCompass={false} />
    <Marker {...position} anchor="bottom">
      <Image src={MarkerImg} alt="Bunker Cafe" width={38} height={52} />
    </Marker>
  </Map>
);

export default MapBox;

"use client";
import React from "react";
import Image from "next/image";

// Фото зі скелетоном: поки файл вантажиться, на його місці біжить блік
const SmartImage = ({ className = "", wrapClassName = "", ...props }) => {
  const [ready, setReady] = React.useState(false);

  return (
    <span
      className={`block overflow-hidden ${ready ? "" : "skeleton"} ${wrapClassName}`}
    >
      <Image
        {...props}
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
        className={`duration-500 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
      />
    </span>
  );
};

export default SmartImage;

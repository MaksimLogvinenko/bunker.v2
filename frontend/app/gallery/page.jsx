import React from "react";
import { pageMeta } from "@/helpers/seo";
//components
import GalleryPhotos from "@/components/GalleryPhotos";
import PageHead from "@/components/PageHead";
//img
import HeadImg from "@/assets/img/gallery/gallery-3.jpg";

export const metadata = pageMeta(
  "Галерея",
  "/gallery",
  "Фото кафе Bunker у Фастові: зал з графіті та неоном, настільний футбол, бар і фірмові настоянки."
);

const Gallery = () => (
  <main>
    <PageHead
      title="Галерея"
      text="Неон, графіті, кікер і бар."
      img={HeadImg}
      position="center 70%"
    />
    <section className="section">
      <div className="container">
        <GalleryPhotos />
      </div>
    </section>
  </main>
);

export default Gallery;

import React from "react";
import { pageMeta } from "@/helpers/seo";
//components
import GalleryPhotos from "@/components/GalleryPhotos";
import PageHead from "@/components/PageHead";
//img
import HeadImg from "@/assets/img/gallery/gallery-3.jpg";

export const metadata = pageMeta("Галерея", "/gallery");

const Gallery = () => (
  <main>
    <PageHead
      subtitle="Gallery"
      title="Смакуйте найкраще разом з нами"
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

import React from "react";
import { loadCategories, loadMenu } from "@/helpers/serverApi";
import { pageMeta } from "@/helpers/seo";
//component
import Menu from "@/components/Menu";
//img
import MainBgImg from "@/assets/img/menu/main-bg.jpg";

export const metadata = pageMeta("Меню", "/menu");

const MenuPage = async () => {
  const [menu, categories] = await Promise.all([loadMenu(), loadCategories()]);

  return (
    <main>
      <section
        className="flex flex-col justify-center min-h-[400px] h-full bg-no-repeat bg-cover bg-center pt-[120px] pb-10 bg-blend-multiply bg-dark/90"
        style={{ backgroundImage: `url(${MainBgImg.src})` }}
      >
        <div className="container">
          <div className="relative flex justify-center items-center md:flex-col md:items-start">
            <div className="flex flex-col text-center">
              <h3 className="subtitle-section">Menu</h3>
              <h1 className="text-white text-[60px] leading-[68px] font-bold mb-8 sm:text-4xl sm:mb-5">
                <span className="text-primary">Об</span>ирай улюблений смаколик
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[70px] sm:py-[50px]">
        <div className="container">
          <Menu initialMenu={menu} initialCategories={categories} />
        </div>
      </section>
    </main>
  );
};

export default MenuPage;

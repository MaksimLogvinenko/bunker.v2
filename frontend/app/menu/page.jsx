import React from "react";
import { loadCategories, loadMenu } from "@/helpers/serverApi";
import { pageMeta } from "@/helpers/seo";
//component
import Menu from "@/components/Menu";
import PageHead from "@/components/PageHead";
//img
import HeadImg from "@/assets/img/gallery/gallery-8.jpg";

export const metadata = pageMeta(
  "Меню",
  "/menu",
  "Меню кафе Bunker у Фастові з цінами: бургери, пательні та стейки, WOK, салати, снеки, коктейлі, пиво, кава."
);

const MenuPage = async () => {
  const [menu, categories] = await Promise.all([loadMenu(), loadCategories()]);

  return (
    <main>
      <PageHead
        title="Меню"
        text="Додавайте страви до списку, щоб швидко замовити."
        img={HeadImg}
      />
      <Menu initialMenu={menu} initialCategories={categories} />
    </main>
  );
};

export default MenuPage;

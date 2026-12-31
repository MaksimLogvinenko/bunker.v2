import React from "react";
import { pageMeta } from "@/helpers/seo";
//components
import ContactForm from "@/components/ContactForm";
import ContactsBlock from "@/components/ContactsBlock";
import PageHead from "@/components/PageHead";
//img
import HeadImg from "@/assets/img/gallery/gallery-4.jpg";

export const metadata = pageMeta(
  "Контакти",
  "/contacts",
  "Кафе Bunker: м. Фастів, вул. Івана Ступака, 23. Телефон +38 093 381 79 02. Щодня 11:00–23:00."
);

const Contacts = () => (
  <main>
    <PageHead
      title="Контакти"
      text="Телефонуйте, пишіть або просто заходьте."
      img={HeadImg}
    />
    <ContactsBlock />
    <section className="section bg-darkLight">
      <div className="container grid grid-cols-2 gap-12 md:grid-cols-1 md:gap-8">
        <div>
          <h2 className="title-section mb-5">Розкажіть, як вам у нас</h2>
          <p className="max-w-[440px] text-lg text-mute">
            Ваш відгук одразу потрапить до команди кафе.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  </main>
);

export default Contacts;

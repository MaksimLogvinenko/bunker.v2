import React from "react";
import Reveal from "@/components/Reveal";
import { pageMeta } from "@/helpers/seo";
//components
import ContactForm from "@/components/ContactForm";
import ContactsBlock from "@/components/ContactsBlock";
import PageHead from "@/components/PageHead";
import SectionTitle from "@/components/SectionTitle";
//img
import HeadImg from "@/assets/img/gallery/gallery-4.jpg";

export const metadata = pageMeta("Контакти", "/contacts");

const Contacts = () => (
  <main>
    <PageHead
      subtitle="Contacts"
      title="Смакуйте найкраще разом з нами"
      img={HeadImg}
    />
    <ContactsBlock />
    <section className="section bg-darkLight">
      <div className="container grid grid-cols-2 gap-12 md:grid-cols-1 md:gap-8">
        <SectionTitle subtitle="Review">
          Залиште свій коментар про наш заклад
        </SectionTitle>
        <Reveal effect="up">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  </main>
);

export default Contacts;

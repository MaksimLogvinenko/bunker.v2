import React from "react";
import Reveal from "@/components/Reveal";
import { contacts, directionsUrl, hours } from "@/helpers/variebles";
import LazyMap from "./LazyMap";
import OpenStatus from "./OpenStatus";
import SectionTitle from "./SectionTitle";

const ContactsBlock = ({ title = "Контакти" }) => (
  <section className="section">
    <div className="container grid grid-cols-[2fr_3fr] gap-12 md:grid-cols-1 md:gap-8">
      <div className="flex flex-col items-start gap-5 min-w-0">
        <SectionTitle className="mb-3">{title}</SectionTitle>
        {contacts.map((item) => (
          <a
            key={item.link}
            href={item.link}
            target={item.target}
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-lg duration-200 hover:text-primary"
          >
            <item.icon className="shrink-0 text-2xl text-violet" />
            <span className="min-w-0 break-words">{item.title}</span>
          </a>
        ))}
        <p className="text-lg">
          Графік роботи: <span className="text-primary">{hours.title}</span>
        </p>
        <OpenStatus />
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-3 sm:w-full"
        >
          Прокласти шлях
        </a>
      </div>
      <Reveal
        effect="right"
        className="h-[440px] overflow-hidden rounded-3xl md:h-[320px]"
      >
        <LazyMap />
      </Reveal>
    </div>
  </section>
);

export default ContactsBlock;

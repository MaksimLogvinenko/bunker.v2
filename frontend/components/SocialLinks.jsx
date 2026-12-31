import React from "react";
import { social } from "@/helpers/variebles";
import { AiFillInstagram, AiFillFacebook } from "react-icons/ai";
import { FaViber } from "react-icons/fa";

const links = [
  { title: "Instagram", href: social.instagram, icon: AiFillInstagram },
  { title: "Facebook", href: social.facebook, icon: AiFillFacebook },
  { title: "Viber", href: social.viber, icon: FaViber },
];

const SocialLinks = () => (
  <div className="flex items-center gap-3">
    {links.map((item) => (
      <a
        key={item.title}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.title}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-gray text-2xl duration-200 hover:bg-primary hover:text-dark"
      >
        <item.icon />
      </a>
    ))}
  </div>
);

export default SocialLinks;

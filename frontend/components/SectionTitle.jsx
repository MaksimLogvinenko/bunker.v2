import React from "react";
import Reveal from "@/components/Reveal";

const SectionTitle = ({ subtitle, children, className = "" }) => (
  <Reveal effect="up" className={className}>
    {subtitle && <p className="subtitle">{subtitle}</p>}
    <h2 className="title-section">{children}</h2>
  </Reveal>
);

export default SectionTitle;

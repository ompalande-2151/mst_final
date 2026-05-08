import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";

const PartnersSection = ({ title, items, bgImage, bgGradient }) => {
  return (
    <section
      className="py-12 bg-black text-white px-5 lg:px-10 pxxl:px-0"
      style={{
        background: bgImage
          ? `url(${getImageUrl(bgImage)})`
          : bgGradient
          ? bgGradient
          : "transparent",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
      }}
    >
      <div className="max-w-[1600px] mx-auto flex flex-col">
        <h2 className="font-new-34 font-orbitron font-semibold mb-10 border-l-4 border-red-600 pl-3 self-center md:self-start">
          {title}
        </h2>
        <div className="flex flex-wrap justify-center gap-10 md:gap-20">
          {items.map((item, idx) => (
            <div key={idx} className="flex justify-center">
              <img
                loading="lazy"
                src={item.logo}
                alt={item.name}
                className="h-16 md:h-20 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;

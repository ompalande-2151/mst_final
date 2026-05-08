import React from "react";
import { getImageUrl } from "../../../utils/apiHandlers";

const HeroSection = () => {
  return (
    <section
      style={{
        background: `url(${getImageUrl("/images/event/eventHeroBg.png")})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
      }}
      className="h-screen text-white relative px-5 "
    >
      <div className="flex flex-col items-center justify-center h-full relative z-10">
        <h1 className="text-center font-orbitron font-74">
          Shaping the Future of <br /> Blockchain Together
          <br />
        </h1>
      </div>
    </section>
  );
};

export default HeroSection;

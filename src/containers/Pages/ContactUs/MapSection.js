import React from "react";

const MapSection = () => {
  return (
    <section className="relative py-20 px-4 z-30 max-w-5xl 2xl:max-w-7xl mx-auto overflow-hidden bg-black">
      <div className="w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[750px] rounded-[30px]">
        <iframe
          title="Masterstroke Technosoft Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4663.143609242132!2d73.79431879573488!3d18.635322539441106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b92d986822d9%3A0x13b0437cbf911d4a!2sKohinoor%20World%20Towers!5e0!3m2!1sen!2sin!4v1754548558186!5m2!1sen!2sin"
          width="100%"
          height="100%"
          className="border-0 w-full h-full rounded-[30px]"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
};

export default MapSection;

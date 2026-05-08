import React from "react";

const Maintenance = () => {
  return (
    <div
      className={`text-center flex flex-col justify-center gap-10 w-full coming-soon-bg`}
    >
      <h1 className="text-[#EE0000] text-[37px]">
        ⚙️ Currently Under Maintenance
      </h1>
      <p className="text-white max-w-full md:max-w-[80%] mx-auto leading-[30px] text-[16px]">
        We apologize for the inconvenience, but the withdrawal feature on our
        website is currently undergoing scheduled maintenance. Our team is
        diligently working to enhance your experience. Please check back soon.
        Thank you for your patience!
      </p>
    </div>
  );
};

export default Maintenance;

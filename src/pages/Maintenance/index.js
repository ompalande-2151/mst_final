import React from "react";

const Maintenance = () => {
  return (
    <div
      className={`text-center flex flex-col justify-center gap-10 coming-soon-bg  h-[105%] lg:h-[104%] w-full`}
    >
      <h1 className="text-[#EE0000] text-[26px] md:text-[50px]">
        🚧 Website is undergoing an upgrade for one hour (05:00 PM to 06:00 PM)
        🚧
      </h1>
      <p className="text-white max-w-full md:max-w-[60%] mx-auto leading-[30px] lg:leading-[50px] text-[20px] lg:text-[30px]">
        We are currently working on some updates to enhance your experience.
        Please check back in one hour. Thank you for your patience!
      </p>
    </div>
  );
};

export default Maintenance;

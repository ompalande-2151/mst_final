import React from "react";
import SwiperSlider from "../SwiperSlider";
import { reactIcons } from "../../../utils/icons";
import { getImageUrl } from "../../../utils/apiHandlers";

const RecentEvents = () => {
  return (
    <section className="max-w-[1600px] mx-auto border-box px-4 lg:px-10 py-10 md:py-20 lg:py-40 lg:grid grid-cols-4 text-white">
      <div className="hidden lg:block">
        <h2 className="font-new-44 font-orbitron mb-6">
          Recent <br /> Event
        </h2>
        <div className="flex items-center justify-between gap-5 max-w-[145px]">
          <button
            // onClick={handlePrev}
            style={{
              background: " linear-gradient(180deg, #7B0505 0%, #000000 100%)"
            }}
            className="bg-red-600 text-white flex-center   rounded-full h-6 w-6 border-2 border-[#CCCCCCCC]"
          >
            {reactIcons.arrowleft}
          </button>
          <p className="font-orbitron font-new-18">3 / 9</p>

          <button
            style={{
              background: " linear-gradient(180deg, #7B0505 0%, #000000 100%)"
            }}
            // onClick={handleNext}
            className=" text-white flex-center   rounded-full h-6 w-6 border-2 border-[#CCCCCCCC]"
          >
            {reactIcons.arrowright}
          </button>
        </div>
      </div>
      <h2 className="font-new-44 font-orbitron mb-10 lg:hidden text-center">
        Recent Event
      </h2>
      <div className="col-span-3">
        <SwiperSlider
          imageArr={[
            getImageUrl("/images/event/whiteImg.png"),
            getImageUrl("/images/event/whiteImg.png"),
            getImageUrl("/images/event/whiteImg.png"),
            getImageUrl("/images/event/whiteImg.png"),
            getImageUrl("/images/event/whiteImg.png"),
            getImageUrl("/images/event/whiteImg.png"),
            getImageUrl("/images/event/whiteImg.png"),
            getImageUrl("/images/event/whiteImg.png")
          ]}
        />
      </div>
      <div className="flex items-center justify-between gap-5 max-w-[145px] lg:hidden mx-auto my-10">
        <button
          // onClick={handlePrev}
          style={{
            background: " linear-gradient(180deg, #7B0505 0%, #000000 100%)"
          }}
          className="bg-red-600 text-white flex-center   rounded-full h-6 w-6 border-2 border-[#CCCCCCCC]"
        >
          {reactIcons.arrowleft}
        </button>
        <p className="font-orbitron font-new-18">3 / 9</p>

        <button
          style={{
            background: " linear-gradient(180deg, #7B0505 0%, #000000 100%)"
          }}
          // onClick={handleNext}
          className=" text-white flex-center   rounded-full h-6 w-6 border-2 border-[#CCCCCCCC]"
        >
          {reactIcons.arrowright}
        </button>
      </div>
    </section>
  );
};

export default RecentEvents;

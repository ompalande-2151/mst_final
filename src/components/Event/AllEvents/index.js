import React from "react";
import { reactIcons } from "../../../utils/icons";
import { getImageUrl } from "../../../utils/apiHandlers";

const months = ["October 2024", "December 2024", "July 2025", "August 2024"];
const AllEvents = () => {
  return (
    <section className="max-w-[1600px] mx-auto border-box px-4 lg:px-10 pt-10 md:py-10 lg:py-20  lg:grid grid-cols-4 text-white relative">
      <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
      <div className="">
        <h2 className="font-new-44 font-orbitron mb-6 text-center lg:text-left">
          All Event
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-white font-mono text-lg mb-6 lg:mb-0">
          {months.map((month) => (
            <li
              key={month}
              className={`font-orbitron font-new-18 ${
                month === "July 2025" ? "text-red-500 underline" : "text-white"
              }
              `}
            >
              {month}
            </li>
          ))}
        </ul>
      </div>
      {/* <h2 className="font-new-44 font-orbitron mb-6 lg:hidden text-center">
        All Event
      </h2> */}
      <div className="col-span-3  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
        {Array(12)
          ?.fill()
          ?.map((_item, index) => (
            <div key={index} className="w-fit mx-auto">
              <img
                loading="lazy"
                src={getImageUrl("/images/event/whiteImg.png")}
                alt=""
                className="mb-6 rounded-[14px]"
              />
              <p className="font-orbitron font-new-18 text-center sm:text-left">
                29 . 9 . 2024
              </p>
            </div>
          ))}
      </div>

      {/* Below pagination is temporary design */}
      <div></div>
      <div className="flex items-center justify-between gap-5 max-w-[145px]  mx-auto lg:mx-0 my-10">
        <div className="flex items-center gap-5">
          <p className="font-orbitron font-new-18 underline">1</p>
          <p className="font-orbitron font-new-18">2</p>
          <p className="font-orbitron font-new-18">3..</p>
        </div>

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

export default AllEvents;

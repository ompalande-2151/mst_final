import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import PropTypes from "prop-types";
import { Navigation, Autoplay } from "swiper/modules";
import { reactIcons } from "../../utils/icons";

const data1 = [
  {
    year: 2024,
    quarter: "Quarter 1",
    content: "Conceptualization & Ideation "
  },
  {
    year: 2024,
    quarter: "Quarter 2",
    content: "Company Establization & Dev Kickstart "
  },
  {
    year: 2024,
    quarter: "Quarter 3",
    content: "Testnet Live"
  },
  {
    year: 2024,
    quarter: "Quarter 4",
    content: "Mainnet Live"
  },
  {
    year: 2025,
    quarter: "Quarter 1",
    content: "SARAL protocol testing"
  },
  {
    year: 2025,
    quarter: "Quarter 2",
    content: "Klethesia Protocol Live"
  },
  {
    year: 2025,
    quarter: "Quarter 3",
    content: "Developer Tools & Sharding dev Kick start"
  },
  {
    year: 2025,
    quarter: "Quarter 4",
    content: "Shard Chains Testnet"
  },
  {
    year: 2026,
    quarter: "Quarter 1",
    content: "Shard Chains Live"
  }
];

const RoadmapSlider = () => {
  return (
    <div className="relative pb-4">
      <Swiper
        pagination={true}
        // spaceBetween={10}
        loop={true}
        breakpoints={{
          10: {
            slidesPerView: 1
            // spaceBetween: 10,
          },
          500: {
            slidesPerView: 2
            // spaceBetween: 10,
          },
          768: {
            slidesPerView: 3
            // spaceBetween: 10,
          },
          // When window width is >= 768px

          // When window width is >= 1024px
          1024: {
            slidesPerView: 4
            // spaceBetween: 10,
          },
          1250: {
            slidesPerView: 4
            // spaceBetween: 10,
          },
          1424: {
            slidesPerView: 5
            // spaceBetween: 10,
          }
        }}
        autoplay={{
          delay: 3500,
          disableOnInteraction: true
        }}
        modules={[Autoplay, Navigation]}
        navigation={{
          nextEl: ".slider1",
          prevEl: ".slider2"
        }}
        className="mySwiper"
      >
        {data1.map((item, index) => (
          <SwiperSlide className="!mr-0 py-10" key={index}>
            <div
              className="group relative border-t-[3px] border-black py-6 pt-16"
              key={index}
            >
              <div className="ax-center -top-3 z-40 h-6 w-6 rounded-full border-[5px] border-black bg-primary-200 group-hover:scale-150"></div>
              <div className="relative rounded-lg pb-14 pt-5 group-hover:bg-primary-200">
                <div className="ax-center -top-3 z-40 hidden h-8 w-8 rotate-45 bg-primary-200 group-hover:block"></div>

                <p className="px-6 font-generalSans text-black text-center text-16 font-semibold">
                  {item.year}
                </p>
                <p className="px-6 font-generalSans text-black text-center text-16 font-semibold">
                  {item.quarter}
                </p>
                <p className="px-6 font-ABeeZee font-normal text-black text-center text-20 font-medium">
                  {item.content}
                </p>
                {/* <button className="absolute bottom-0 mt-5 hidden w-full rounded-b-lg bg-black py-1 text-white group-hover:block">
                  Click here
                </button> */}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="slider2 flex-center absolute left-0 top-7 z-20 bg-black p-2 text-16 text-white">
        {reactIcons.arrowleft}
      </button>
      <button className="slider1 flex-center absolute right-0 top-7 z-20 bg-black p-2 text-16 text-white">
        {reactIcons.arrowright}
      </button>
    </div>
  );
};
RoadmapSlider.propTypes = {
  setProviderSearch: PropTypes.func.isRequired,
  setUrl: PropTypes.func.isRequired
};
export default RoadmapSlider;

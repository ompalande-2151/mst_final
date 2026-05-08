import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
// import { Pagination } from 'swiper/modules';

export default function SwiperSlider({ imageArr }) {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={30}
      pagination={{
        clickable: true
      }}
      breakpoints={{
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 40 }
      }}
      // modules={[Pagination]}
      className="mySwiper"
    >
      {imageArr?.map((item, index) => (
        <SwiperSlide key={index} className=" ">
          <div className="w-fit mx-auto">
            <img
              loading="lazy"
              src={item}
              alt=""
              className="mb-6 rounded-[14px]"
            />
            <p className="font-orbitron font-new-18 text-center sm:text-left">
              29 . 9 . 2024
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

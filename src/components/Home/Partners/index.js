import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useNavigate } from "react-router-dom";
import usePartners from "../../../hooks/usePartners";

// const AutoScrollRow = ({ partners = [], reverse = true }) => {
//   const navigate = useNavigate();

//   return (
//     <Swiper
//       modules={[Autoplay]}
//       loop={true}
//       slidesPerView={"auto"}
//       spaceBetween={20}
//       speed={3000}
//       autoplay={{
//         delay: 0,
//         disableOnInteraction: false,
//         reverseDirection: reverse,
//       }}
//       className="w-full"
//     >
//       {partners.concat(partners).map((partner, i) => (
//         <SwiperSlide
//           key={partner.id + "-" + i}
//           className="!w-[274px] !h-[80px] flex justify-center items-center bg-white rounded-lg my-3 overflow-hidden shadow-md cursor-pointer"
//           onClick={() => {
//             // If you want to go external link
//             // if (partner.companyUrl) {
//             //   window.open(partner.companyUrl, "_blank");
//             // } else {
//             //   navigate("/partners");
//             // }
//             navigate("/partners");
//           }}
//         >
//           <img
//             src={partner.companyLogo}
//             alt={partner.companyName}
//             className="h-full w-full object-contain"
//           />
//         </SwiperSlide>
//       ))}
//     </Swiper>
//   );
// };

const AutoScrollRow = ({ partners = [], reverse = true }) => {
  const navigate = useNavigate();

  // Duplicate slides dynamically for smooth infinite effect
  const repeatedPartners = React.useMemo(() => {
    if (!partners.length) return [];

    let minSlides = 10; // minimum slides for smooth loop
    let repeated = [];

    while (repeated.length < minSlides) {
      repeated = [...repeated, ...partners];
    }

    return repeated;
  }, [partners]);

  return (
    <Swiper
      modules={[Autoplay]}
      loop={true}
      slidesPerView={"auto"}
      spaceBetween={20}
      speed={4000}
      allowTouchMove={true}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: reverse,
      }}
      className="w-full"
    >
      {repeatedPartners.map((partner, i) => (
        <SwiperSlide
          key={partner.id + "-" + i}
          className="!w-[274px] !h-[80px] flex justify-center items-center bg-white rounded-lg my-3 overflow-hidden shadow-md cursor-pointer"
          onClick={() => navigate("/partnership")}
        >
          <img
            src={partner.companyLogo}
            alt={partner.companyName}
            className="h-full w-full object-contain"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

const Partners = () => {
  const { data } = usePartners();
  if (!data?.length) return null;
  const filteredPartners = data.filter(
    (partner) => partner.priority === 1 && partner.publish === 1,
  );
  const firstRow = filteredPartners.slice(0, 10);
  const secondRow = filteredPartners.slice(10, 20);
  const thirdRow = filteredPartners.slice(20);
  return (
    <div className=" bg-[radial-gradient(circle_at_-18%_-70%,_rgba(255,0,0,0.4),_transparent_60%)]">
      <div className="w-full  justify-center max-w-[1600px] mx-auto px-5 lg:px-10 pxxl:px-0  py-[50px]  flex flex-col gap-6 overflow-hidden">
        {firstRow.length > 0 && <AutoScrollRow partners={firstRow} />}
        {secondRow.length > 0 && (
          <AutoScrollRow partners={secondRow} reverse={false} />
        )}
        {thirdRow.length > 0 && <AutoScrollRow partners={thirdRow} />}
      </div>
    </div>
  );
};

export default Partners;

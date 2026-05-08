import PropTypes from "prop-types";
import React from "react";

const ArrowBtn = ({ title, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="p-[1px] group rounded-[18px] w-fit mx-auto"
      style={{
        background:
          "linear-gradient(90deg, #FF0101 0%, #C20000 50%, #FFFFFF 100%)"
      }}
    >
      <button className="flex items-center justify-center gap-[8px] sm:gap-[10px] text-[14px] sm:text-[16px] py-2 sm:py-2 px-5 sm:px-7 font-orbitron font-medium rounded-[18px] bg-[#400000] text-white transition-colors duration-300 hover:bg-[#5a0000] active:bg-[#2e0000]">
        {title}
        <span>
          <img
            loading="lazy"
            src="/images/rightArrow.svg"
            className="w-5 group-hover:translate-x-1 ease-in-out transition-all"
            alt=""
          />
        </span>
      </button>
    </div>
  );
};
ArrowBtn.propTypes = {
  title: PropTypes.string,
  onClick: PropTypes.func
};
export default ArrowBtn;

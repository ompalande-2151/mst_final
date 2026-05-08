import React from "react";
import { PropTypes } from "prop-types";
const ImageText = ({ head, para, imageDir, imgSrc }) => {
  return (
    <div className="mx-auto grid max-w-[1550px] wlg:mx-5 wlg:grid-cols-2 wxl:mx-10">
      <div
        className={`${
          imageDir == "left"
            ? "order-2 flex items-center wlg:order-1 wlg:justify-start"
            : "order-2 flex items-center wlg:justify-end"
        } flex items-center justify-center p-3`}
      >
        <img loading="lazy" src={imgSrc} alt="" className="" />
      </div>
      <div
        className={`${
          imageDir == "left" ? "order-1 wlg:order-2" : "order-1"
        } flex flex-col justify-center p-3 wsm:mx-10 wlg:mx-0`}
      >
        <h1 className="mb-3 text-[35px] font-bold leading-[50px] wlg:text-[50px] wlg:leading-[80px] wxl:text-[60px]">
          {head}
        </h1>
        <p className="text-18 leading-7 md:text-20 wlg:text-24 wlg:leading-[35px]">
          {para}
        </p>
      </div>
    </div>
  );
};
ImageText.propTypes = {
  head: PropTypes.string,
  para: PropTypes.string,
  imageDir: PropTypes.string,
  imgSrc: PropTypes.string
};
export default ImageText;

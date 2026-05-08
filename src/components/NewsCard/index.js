import React from "react";
import { PropTypes } from "prop-types";
import { formatDate } from "../TimeDifference";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import extractText from "../../utils/extractText";
import moment from "moment";

const NewsCard = ({ item }) => {
  const filteredMedia = item.media.filter((item) => item.formats !== null);
  const filteredItem = {
    ...item,
    imageMedia: filteredMedia
  };
  const navigate = useNavigate();

  return (
    <div
      className="group relative cursor-pointer overflow-hidden rounded-xl bg-white border border-[#ee0000] shadow-md transition-transform duration-300  hover:shadow-lg"
      onClick={() => navigate(`/news-details/${filteredItem.slug}`)}
    >
      {/* Image with hover zoom and dark overlay */}
      <div className="relative h-[200px] w-full overflow-hidden rounded-md">
        <img
          loading="lazy"
          src={`${process.env.REACT_APP_WEB_API_URL}${
            filteredItem.imageMedia
              ? filteredItem?.imageMedia[0].formats?.small?.url ||
                filteredItem?.imageMedia[0].formats?.thumbnail?.url ||
                filteredItem?.imageMedia[0].formats?.medium?.url ||
                filteredItem?.imageMedia[0].formats?.large?.url
              : ""
          }`}
          alt={filteredItem?.imageMedia[0]?.name || ""}
          className="h-full w-full  transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay effect */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Heading text on image */}
        <div className="absolute min-h-[50px] font-adLam bottom-2 left-2 right-2 z-10 bg-black/70 px-3 py-1 text-white text-sm font-medium rounded line-clamp-2">
          {filteredItem.title}
        </div>
      </div>

      {/* Info section below */}
      <div className="p-3">
        <div className="flex items-center gap-x-3">
          <span className="text-[13px] font-medium text-gray-600">
            {moment(filteredItem.createdAt).format("ll")}
          </span>
        </div>

        {/* Optional description */}
        <div className="mt-2">
          {filteredItem?.description ? (
            <p className="line-clamp-3 font-ABeeZee  text-gray-600 text-[13px]">
              {extractText(filteredItem?.description)}
            </p>
          ) : (
            <p className="text-slate-400 text-[13px]">No content available</p>
          )}
        </div>

        {/* Read More Link */}
        <Link className="mt-3 font-ABeeZee inline-block underline font-semibold text-slate-500 text-[12px]">
          Read More
        </Link>
      </div>
    </div>
  );
};
NewsCard.propTypes = {
  // item: PropTypes.obj
};
export default NewsCard;

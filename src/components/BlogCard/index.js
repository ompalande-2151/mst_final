import React from "react";
import { PropTypes } from "prop-types";
import { formatDate } from "../TimeDifference";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import extractText from "../../utils/extractText";
import moment from "moment";

const BlogCard = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/blog-details/${item.slug}`)}
      className="group relative  border border-[#ee0000] cursor-pointer rounded-2xl h-[385px] bg-gradient-to-br from-[#ffffff] via-[#f8f8f8] to-[#f1f1f1] p-[1px] transition-all duration-300 hover:shadow-[0_0_25px_#ee0000]/50"
    >
      {/* Inner Card */}
      <div className="rounded-[inherit] bg-white p-4 h-full w-full transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.05)] group-hover:shadow-[0_6px_30px_rgba(238,0,0,0.15)]">
        {/* Image */}
        <div className="h-[180px] w-full mb-3 overflow-hidden rounded-xl border border-[#eeeeee]">
          <img
            loading="lazy"
            src={`${process.env.REACT_APP_WEB_API_URL}${
              item.cardImage?.formats?.small?.url || ""
            }`}
            alt={item.cardImage?.alternativeText || "Blog Image"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Category + Date */}
        <div className="flex items-center justify-between mb-2">
          <span className="rounded-full bg-[#fff5f5] px-3 py-[2px] text-xs font-medium text-[#ee0000] border border-[#ee0000]/20">
            {item.category}
          </span>
          <span className="text-xs text-gray-600">
            {moment(item.createdAt).format("ll")}
          </span>
        </div>

        {/* Heading */}
        <h3 className="text-[18px] leading-5 font-adLam font-medium text-gray-800  transition-colors duration-300 line-clamp-2">
          {item.heading}
        </h3>

        {/* Description */}
        <p className="mt-1 font-ABeeZee text-sm text-gray-600 line-clamp-3">
          {item.description
            ? extractText(item.description)
            : "No content available"}
        </p>

        {/* Read More */}
        <div className="mt-2  font-ABeeZee inline-flex items-center text-sm font-semibold text-gray-700 group-hover:text-[#ee0000] group-hover:underline transition-all">
          Read More
          <svg
            className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
BlogCard.propTypes = {
  // item: PropTypes.obj
};
export default BlogCard;

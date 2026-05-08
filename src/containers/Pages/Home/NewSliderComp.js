import React, { useEffect, useState } from "react";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import usePageWidth from "../../../hooks/usePageWidth";
import { getWReq } from "../../../utils/apiHandlers";
import extractText from "../../../utils/extractText";
import { reactIcons } from "../../../utils/icons";

export default function BlogsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const pageWidth = usePageWidth();
  const navigate = useNavigate();

  const slidesPerView = pageWidth < 640 ? 1 : pageWidth < 1024 ? 2 : 3;

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      try {
        const [blogsRes, newsRes] = await Promise.all([
          getWReq("/api/blogs?populate=*&sort=createdAt:desc"),
          getWReq("/api/news?populate=*&sort=createdAt:desc")
        ]);
        const blogs = blogsRes?.status
          ? blogsRes.data.data.slice(0, 8).map((d) => ({ ...d, type: "blog" }))
          : [];
        const news = newsRes?.status
          ? newsRes.data.data.slice(0, 8).map((d) => ({
              ...d,
              type: "news",
              imageMedia: d.media.filter((m) => m.formats)
            }))
          : [];
        setFilteredBlogs([...blogs, ...news]);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  // ✅ autoplay
  useEffect(() => {
    if (!filteredBlogs.length) return;
    const id = setInterval(() => {
      setActiveIndex(
        (i) => (i + 1) % (filteredBlogs.length - slidesPerView + 1)
      );
    }, 3000);
    return () => clearInterval(id);
  }, [filteredBlogs, slidesPerView]);
  const handleNext = () => {
    setActiveIndex((prev) =>
      prev < filteredBlogs.length - slidesPerView ? prev + 1 : 0
    );
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev > 0 ? prev - 1 : filteredBlogs.length - slidesPerView
    );
  };

  return (
    <>
      <section className="relative z-20 py-10 text-white flex w-full flex-col md:flex-row max-w-[1600px] mx-auto px-4">
        <button
          onClick={handlePrev}
          className="absolute right-16 -bottom-4 -translate-y-1/2 bg-gradient-to-r from-[#3F0202] to-[#000000] text-white border border-[#ff0000]  p-1.5 font-bold  rounded-full shadow-md z-30"
        >
          {reactIcons.arrowleft}
        </button>
        <button
          onClick={handleNext}
          className="absolute right-6 -bottom-4 -translate-y-1/2 bg-gradient-to-r from-[#3F0202] to-[#000000] text-white border border-[#ff0000] p-1.5 font-bold  rounded-full shadow-md z-30"
        >
          {reactIcons.arrowright}
        </button>
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              width: `${(filteredBlogs.length * 100) / slidesPerView}%`,
              transform: `translateX(-${
                activeIndex * (100 / filteredBlogs.length)
              }%)`
            }}
          >
            {filteredBlogs.map((item) => (
              <div
                key={item.id}
                className="flex-shrink-0 px-2"
                style={{ width: `${100 / filteredBlogs.length}%` }}
              >
                <div className="p-4 w-full max-w-[370px] md:max-w-[400px] lg:max-w-[484px] h-[520px] gap-4 rounded-[15px] bg-[linear-gradient(180deg,#636363_0%,#B30000_100%)]">
                  <img
                    className="mb-5 rounded-md rounded-b-none rounded-t-[15px] h-[285px] w-[455px] object-center justify-items-center"
                    src={
                      item.type === "blog"
                        ? `${process.env.REACT_APP_WEB_API_URL}${
                            item.cardImage?.formats?.small?.url || ""
                          }`
                        : `${process.env.REACT_APP_WEB_API_URL}${
                            item.imageMedia?.[0]?.formats?.small?.url || ""
                          }`
                    }
                    alt="cover"
                  />
                  <div className="flex justify-between mb-[16px] text-14 font-satoshi font-medium text-white leading-4">
                    <p>
                      {item.type === "blog" ? item.category : "Latest News"}
                    </p>
                    <p>{moment(item.createdAt).format("ll")}</p>
                  </div>
                  <h3 className="line-clamp-1 mb-[10px] text-16 font-satoshi font-bold leading-6">
                    {item.type === "blog" ? item.heading : item.title}
                  </h3>
                  <p className="line-clamp-2 mb-[26px] text-14 font-satoshi font-normal leading-5">
                    {extractText(item.description || "")}
                  </p>
                  <div className="flex justify-end">
                    <button
                      onClick={() =>
                        navigate(
                          item.type === "blog"
                            ? `/blog-details/${item.slug}`
                            : `/news-details/${item.slug}`
                        )
                      }
                      className="bg-white text-black rounded-md w-[140px] h-[37px]  text-[14px] font-medium font-satoshi  uppercase"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

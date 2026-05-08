import React, { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import usePageWidth from "../../hooks/usePageWidth.js";

function BlogCardSlider({ featuredBlogs = [], setActiveIndex }) {
  const [slidesPreviewCount, setSlidesPreviewCount] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const width = usePageWidth();
  const intervalRef = useRef(null);

  const slides = useMemo(() => {
    if (!featuredBlogs || featuredBlogs.length === 0) return [];
    return featuredBlogs.length <= 5
      ? [...featuredBlogs, ...featuredBlogs]
      : featuredBlogs;
  }, [featuredBlogs]);

  useEffect(() => {
    if (featuredBlogs.length === 1) return;
    else if (width < 640) setSlidesPreviewCount(2);
    else if (featuredBlogs.length === 2) setSlidesPreviewCount(2);
    else if (featuredBlogs.length === 3) setSlidesPreviewCount(3);
    else if (featuredBlogs.length === 4) setSlidesPreviewCount(4);
    else if (featuredBlogs.length >= 5) setSlidesPreviewCount(5);
  }, [featuredBlogs, width]);

  const jumpToStart = () => {
    setIsTransitioning(false);
    setCurrentIndex(0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsTransitioning(true));
    });
  };

  useEffect(() => {
    if (slides.length === 0) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const total = slides.length;
        const realCount = featuredBlogs.length || 1;
        const lastValidStart = Math.max(total - slidesPreviewCount, 0);

        let next = prev + 1;
        if (next > lastValidStart) {
          setActiveIndex(0);
          jumpToStart();
          return 0;
        }

        const realIndexForOriginal =
          realCount <= 5 && next >= realCount ? next - realCount : next;

        setActiveIndex(realIndexForOriginal);
        return next;
      });
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, [slides.length, slidesPreviewCount, featuredBlogs.length, setActiveIndex]);

  if (featuredBlogs.length <= 1) return null;

  return (
    <div className=" bg-[linear-gradient(78.79deg,#720000_-18.84%,#000000_30.39%)] px-5 md:px-14 pb-8 -mt-[2px]">
      <div
        className={`relative overflow-hidden bg-white py-1.5 wmd:py-3 ${
          slidesPreviewCount === 2 && "w-[90%] wsm:w-[40%]"
        } ${slidesPreviewCount === 3 && "w-[90%] wmd:w-[55%]"} ${
          slidesPreviewCount === 4 && "w-[100%] wmd:w-[70%]"
        } mx-auto`}
      >
        <div className="absolute -left-1.5 top-0 bottom-0 h-full w-10 wmd:w-24 bg-gradient-to-r from-[#ee0000] to-transparent z-10" />
        <div className="absolute -right-1 top-0 bottom-0 h-full w-10 wmd:w-24 bg-gradient-to-l from-[#ee0000] prima to-transparent z-10" />

        <div className="relative overflow-hidden px-10">
          <div
            className={`flex ${
              isTransitioning
                ? "transition-transform duration-700 ease-in-out"
                : ""
            }`}
            style={{
              transform: `translateX(-${
                (100 / slidesPreviewCount) * currentIndex
              }%)`
            }}
          >
            {slides.map((image, index) => (
              <div
                key={index}
                className="px-1 box-border"
                style={{ flex: `0 0 calc(100% / ${slidesPreviewCount})` }}
              >
                <img
                  loading="lazy"
                  src={`${process.env.REACT_APP_WEB_API_URL}${
                    image?.cardImage?.formats?.medium?.url ||
                    image?.cardImage?.formats?.small?.url
                  }`}
                  alt={"BlockChain"}
                  className="rounded-[4px] w-full h-auto border border-slate-400"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

BlogCardSlider.propTypes = {
  featuredBlogs: PropTypes.array,
  setActiveIndex: PropTypes.func.isRequired
};

export default BlogCardSlider;

{
  /*eslint-disable */
}
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import BlogCard from "../../../components/BlogCard";
import Loading from "../../../components/Loading";
import { useNavigate } from "react-router-dom";
import { getWReq } from "../../../utils/apiHandlers";
import { reactIcons } from "../../../utils/icons";
import BlogCardSlider from "../../../components/BlogCardSlider";
import NewsCard from "../../../components/NewsCard";

const News = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const getNews = async () => {
    try {
      https: setIsLoading(true);
      const res = await getWReq(
        "/api/news?populate=*&sort=createdAt:desc&pagination[start]=0&pagination[limit]=10000"
      );
      const { status, data, error } = res;
      if (status) {
        setFilteredBlogs(data?.data);
      } else if (error) {
        // toast.error(Array.isArray(error) ? error[0] : error, { toastId: 79 });
      }
    } catch (error) {
      console.error("Error fetching blogs:");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  // Calculate total pages
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);

  const paginatedBlogs = filteredBlogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <section className="bg-[linear-gradient(78.79deg,#720000_-18.84%,#000000_30.39%)]">
      {isLoading ? (
        <>
          {/* 🧱 Blog Grid Skeleton */}
          <div className="h-[70vh] ">
            <div className="mt-20 w-[90%] md:w-[75%] grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-4 mx-auto">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="rounded-xl overflow-hidden">
                  <div className="h-[150px] w-full shimmer-bg rounded-md" />
                  <div className="mt-3 h-4 w-[80%] shimmer-bg rounded" />
                  <div className="mt-2 h-4 w-[60%] shimmer-bg rounded" />
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* ✅ Blog Grid */}
          <div className=" ">
            <div className=" w-[90%] md:w-[75%] mx-auto">
              <div className="flex  items-center justify-between text-center">
                <h1 className="w-full mt-20 text-center font-orbitron  text-white text-[40px] font-bold leading-[50px] md:text-start">
                  News
                </h1>
              </div>

              <div className="mt-10">
                <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 md:p-0 lg:grid-cols-4">
                  {paginatedBlogs.map((item, index) => (
                    <NewsCard item={item} key={index} />
                  ))}
                </div>{" "}
                {filteredBlogs.length === 0 && (
                  <div className="md:min-h-[240px] min-h-[100px] flex justify-center items-center">
                    <p className=" text-[18px] font-medium">No News found.</p>
                  </div>
                )}
                {/* Pagination */}
                {filteredBlogs && filteredBlogs.length > 0 && (
                  <div className="mt-8 flex items-center justify-end space-x-3 px-5">
                    <button
                      className={`cursor-pointer rounded-full border border-gray-300 p-2 ${
                        currentPage === 1
                          ? "cursor-not-allowed text-gray-500"
                          : "text-primary-200"
                      }`}
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      {reactIcons.leftArrow}
                    </button>
                    <div className="flex items-center gap-2 text-[14px]">
                      <span className="text-gray-600">
                        {currentPage} of {totalPages}
                      </span>
                    </div>
                    <button
                      className={`cursor-pointer rounded-full border border-gray-300 p-2 ${
                        currentPage === totalPages
                          ? "cursor-not-allowed text-gray-500"
                          : "text-primary-200"
                      }`}
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      {reactIcons.rightArrow}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default News;

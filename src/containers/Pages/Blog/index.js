import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import BlogCard from "../../../components/BlogCard";
import { useNavigate } from "react-router-dom";
import { getWReq } from "../../../utils/apiHandlers";
import { reactIcons } from "../../../utils/icons";
import BlogCardSlider from "../../../components/BlogCardSlider";
import { Helmet } from "react-helmet";

const Blog = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [featuredBlogs, setFeaturedBlogs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const itemsPerPage = 12;
  const navigate = useNavigate();

  const getBlogs = async () => {
    try {
      setIsLoading(true);
      const res = await getWReq(
        "/api/blogs?populate=*&sort=createdAt:desc&pagination[start]=0&pagination[limit]=10000",
      );
      const { status, data, error } = res;
      if (status) {
        setFilteredBlogs(data.data);
        setFeaturedBlogs(data?.data?.filter((blog) => blog.featured === true));
      } else if (error) {
        toast.error(Array.isArray(error) ? error[0] : error, { toastId: 79 });
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const paginatedBlogs = filteredBlogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>MST Blockchain Blogs | Insights and Updates</title>
        <link rel="canonical" href="https://mstblockchain.com/blogs" />
        <meta name="description" content="Latest insights, trends, and industry updates in blockchain, Layer 1 platforms, and Web3." />
      </Helmet>

      <main className="bg-white text-black min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 pt-24 pb-12 md:px-16 md:pt-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.08),transparent_35%),radial-gradient(circle_at_top_right,rgba(0,0,0,0.05),transparent_30%)]" />
          
          <div className="relative mx-auto max-w-[90rem]">
            {isLoading ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
                <div className="space-y-6">
                  <div className="h-6 w-24 bg-black/5 rounded-full" />
                  <div className="h-16 w-full bg-black/5 rounded-xl" />
                  <div className="h-24 w-3/4 bg-black/5 rounded-xl" />
                </div>
                <div className="h-[400px] bg-black/5 rounded-3xl" />
              </div>
            ) : (
              featuredBlogs.length > 0 && (
                <div className="space-y-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div 
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <span className="inline-block px-4 py-1.5 bg-red-50 text-[#ff2d2d] rounded-full text-xs font-bold uppercase tracking-wider">
                        {featuredBlogs[activeIndex]?.category}
                      </span>
                      <h1 className="bungee-regular text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight text-black font-extrabold uppercase">
                        {featuredBlogs[activeIndex]?.heading}
                      </h1>
                      <p className="text-lg text-black/60 leading-relaxed max-w-xl">
                        {featuredBlogs[activeIndex]?.subHeading}
                      </p>
                      <button
                        onClick={() => navigate(`/blog-details/${featuredBlogs[activeIndex]?.slug}`)}
                        className="px-8 py-3 bg-[#ff2d2d] text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-black transition-colors duration-300 transform hover:scale-105"
                      >
                        Read Featured Article
                      </button>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative group cursor-pointer"
                      onClick={() => navigate(`/blog-details/${featuredBlogs[activeIndex]?.slug}`)}
                    >
                      <div className="absolute inset-0 bg-[#ff2d2d]/10 rounded-[2.5rem] blur-3xl group-hover:bg-[#ff2d2d]/20 transition-colors" />
                      <div className="relative overflow-hidden rounded-[2rem] border border-black/5 shadow-2xl">
                        <img
                          src={`${process.env.REACT_APP_WEB_API_URL}${featuredBlogs[activeIndex]?.cardImage?.formats?.medium?.url || featuredBlogs[activeIndex]?.cardImage?.url}`}
                          alt="Featured Blog"
                          className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    </motion.div>
                  </div>

                  <BlogCardSlider
                    featuredBlogs={featuredBlogs}
                    setActiveIndex={setActiveIndex}
                  />
                </div>
              )
            )}
          </div>
        </section>

        {/* Blog Grid */}
        <section className="px-6 py-20 md:px-16 bg-slate-50/50">
          <div className="mx-auto max-w-[90rem]">
            <div className="mb-12">
              <h2 className="bungee-regular text-3xl sm:text-4xl text-black font-extrabold uppercase">
                All Stories
              </h2>
              <div className="h-1.5 w-20 bg-[#ff2d2d] mt-4 rounded-full" />
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="h-[400px] bg-black/5 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {paginatedBlogs.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <BlogCard item={item} />
                    </motion.div>
                  ))}
                </div>

                {filteredBlogs.length === 0 && !isLoading && (
                  <div className="text-center py-20">
                    <p className="text-xl text-black/40 font-medium">No blogs found.</p>
                  </div>
                )}

                {/* Pagination */}
                {filteredBlogs.length > itemsPerPage && (
                  <div className="mt-20 flex items-center justify-center gap-6">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`flex items-center gap-2 px-6 py-2 rounded-full border border-black/10 font-bold uppercase tracking-widest text-[10px] transition-all
                        ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-black hover:text-white'}`}
                    >
                      {reactIcons.leftArrow} Previous
                    </button>
                    
                    <span className="text-xs font-bold tracking-widest uppercase text-black/40">
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`flex items-center gap-2 px-6 py-2 rounded-full border border-black/10 font-bold uppercase tracking-widest text-[10px] transition-all
                        ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-black hover:text-white'}`}
                    >
                      Next {reactIcons.rightArrow}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default Blog;

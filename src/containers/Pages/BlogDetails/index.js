import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import parse from "html-react-parser";
import { reactIcons } from "../../../utils/icons";
import { Helmet } from "react-helmet";
import moment from "moment";
import { motion } from "framer-motion";

const BlogDetails = ({
  initialData,
  slug: serverSlug,
  fullUrl: serverFullUrl
}) => {
  const { slug: clientSlug } = useParams?.() || {};
  const slug = clientSlug || serverSlug;
  const [isLoading, setIsLoading] = useState(false);
  const [userDetail, setUserDetail] = useState(initialData || {});

  const getDetail = useCallback(async () => {
    if (initialData) return;
    try {
      setIsLoading(true);
      const response = await fetch(`https://cms.mstblockchain.com/api/blogs?filters[slug][$eq]=${slug}&populate=*`, {
        headers: { "accept": "application/json" },
        method: "GET"
      });
      const result = await response.json();

      if (result.data) {
        setUserDetail(result.data[0] || {});
      } else if (result.error) {
        toast.error(Array.isArray(result.error) ? result.error[0] : result.error, {
          toastId: "error"
        });
      }
    } catch (err) {
      console.error("Error fetching blog details:", err);
    } finally {
      setIsLoading(false);
    }
  }, [slug, initialData]);

  useEffect(() => {
    getDetail();
  }, [getDetail]);

  const {
    heading,
    description,
    publishedAt,
    cardImage,
    metaDescription,
    metaTitle,
    metaKeywords,
    category,
    author,
    createdAt
  } = userDetail;

  const imageUrl =
    cardImage?.formats?.large?.url ||
    cardImage?.formats?.medium?.url ||
    cardImage?.formats?.small?.url ||
    cardImage?.url;

  const fullImageUrl = imageUrl
    ? `https://cms.mstblockchain.com${imageUrl}`
    : "";
  const fullUrl =
    typeof window !== "undefined" ? window.location.href : serverFullUrl || "";

  return (
    <>
      <Helmet>
        <title>{metaTitle || heading}</title>
        <meta name="title" content={metaTitle || heading} />
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta property="og:title" content={metaTitle || heading} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={fullImageUrl} />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main className="bg-white text-black min-h-screen">
        <section className="relative overflow-hidden px-6 pt-24 pb-16 md:px-16 md:pt-32 md:pb-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.10),transparent_35%),radial-gradient(circle_at_top_right,rgba(0,0,0,0.05),transparent_30%)]" />
          
          <div className="relative mx-auto max-w-[50rem]">
            {/* Back Button */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8"
            >
              <Link
                to="/blogs"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/5 hover:bg-black/10 transition-colors text-black"
              >
                {reactIcons.back}
              </Link>
            </motion.div>

            {isLoading ? (
              <div className="space-y-6 animate-pulse">
                <div className="h-12 bg-black/5 rounded-xl w-3/4" />
                <div className="h-6 bg-black/5 rounded-lg w-1/2" />
                <div className="h-96 bg-black/5 rounded-2xl w-full" />
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Heading */}
                <h1 className="bungee-regular text-2xl sm:text-4xl lg:text-5xl leading-tight tracking-tight text-black font-extrabold uppercase mb-6">
                  {heading}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 mb-10 text-sm font-medium text-black/60 border-y border-black/5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center overflow-hidden">
                      <img src="/profile.png" alt="author" className="h-full w-full object-cover" />
                    </div>
                    <span className="text-black font-bold uppercase tracking-wider text-[10px]">
                      {author || "Masterstroke Technosoft"}
                    </span>
                  </div>
                  
                  <span className="h-1 w-1 rounded-full bg-black/20" />
                  
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold">Published at - </span>
                    <span className="text-black">{moment(createdAt).format("LL")}</span>
                  </div>

                  {category && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-black/20" />
                      <span className="px-3 py-1 bg-red-50 text-[#ff2d2d] rounded-full text-[10px] font-bold uppercase tracking-wider">
                        #{category}
                      </span>
                    </>
                  )}
                </div>

                {/* Hero Image */}
                {fullImageUrl && (
                  <div className="relative overflow-hidden rounded-3xl border border-black/5 shadow-2xl mb-12">
                    <img
                      src={fullImageUrl}
                      alt={heading}
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="prose prose-lg max-w-none prose-headings:bungee-regular prose-headings:uppercase prose-p:leading-relaxed">
                  <div className="source-serif text-lg md:text-xl text-black/80 leading-relaxed">
                    {description ? extractDomElements(description) : <p>No content available</p>}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default BlogDetails;

function extractDomElements(description) {
  const transform = (node) => {
    if (node.type === "tag") {
      const tag = node.name;
      const customClasses = {
        h1: "bungee-regular text-2xl md:text-3xl mt-12 mb-6 font-extrabold uppercase text-black leading-tight",
        h2: "bungee-regular text-xl md:text-2xl mt-10 mb-5 font-extrabold uppercase text-black leading-tight",
        h3: "bungee-regular text-lg md:text-xl mt-8 mb-4 font-extrabold uppercase text-black leading-tight",
        p: "mt-6 text-black/80 leading-relaxed",
        span: "text-black/80 leading-relaxed",
        ul: "list-disc mt-6 pl-6 space-y-3 text-black/80",
        ol: "list-decimal mt-6 pl-6 space-y-3 text-black/80",
        li: "pl-2 text-black/80",
        a: "text-[#ff2d2d] underline font-semibold hover:text-black transition-colors",
        img: "rounded-2xl shadow-lg my-10 w-full",
        blockquote: "border-l-4 border-[#ff2d2d] pl-6 py-2 my-8 italic text-black/70 bg-red-50/50 rounded-r-xl"
      };

      const className = customClasses[tag] || "";
      if (className) {
        node.attribs.class = className;
      }
    }
  };

  return parse(description, { replace: transform });
}
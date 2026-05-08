import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import parse from "html-react-parser";
import Loading from "../../../components/Loading";
import { getWReq } from "../../../utils/apiHandlers";
import { reactIcons } from "../../../utils/icons";
import { Helmet } from "react-helmet";
import moment from "moment";

const NewDetails = ({
  initialData,
  slug: serverSlug,
  fullUrl: serverFullUrl
}) => {
  const { slug: clientSlug } = useParams?.() || {};
  const slug = clientSlug || serverSlug;
  const [isLoading, setIsLoading] = useState(false);
  const [newsDetail, setNewsDetail] = useState(initialData || {});
  const [mediaIndex, setMediaIndex] = useState(0); // Manual swiper state

  const getDetail = useCallback(async () => {
    if (initialData) return;
    try {
      setIsLoading(true);
      const res = await getWReq(
        `/api/news?filters[slug][$eq]=${slug}&populate=*`
      );
      const { status, data, error } = res;
      if (status) {
        setNewsDetail(data.data[0] || {});
      } else if (error) {
        toast.error(Array.isArray(error) ? error[0] : error, {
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
    description,
    metaDescription,
    metaTitle,
    metaKeywords,
    sourceName,
    sourceUrl,
    createdAt,
    title,
    media
  } = newsDetail;

  const filteredMedia =
    (media && media.filter((item) => item.formats !== null)) || [];

  const imageUrl =
    filteredMedia[0]?.formats?.large?.url ||
    filteredMedia[0]?.formats?.medium?.url ||
    filteredMedia[0]?.formats?.small?.url;

  const fullImageUrl = imageUrl
    ? `${process.env.REACT_APP_WEB_API_URL}${imageUrl}`
    : "";
  const fullUrl =
    typeof window !== "undefined" ? window.location.href : serverFullUrl || "";

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="title" content={metaTitle} />
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={fullImageUrl} />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={fullImageUrl} />
        <meta name="twitter:url" content={fullUrl} />
      </Helmet>

      <section className=" !bg-[linear-gradient(78.79deg,#720000_-18.84%,#000000_30.39%)] p-3 mt-[4.5rem] lg:px-[3rem]">
        {isLoading ? (
          <div className="flex h-[70vh] items-center justify-center">
            {/* <Loading /> */}
            <div className="flex justify-center gap-4 font-space w-full">
              <div className="flex flex-col items-center px-2 w-[100%] md:w-[90%] lg:w-[85%]">
                {/* Header Skeleton */}
                <div className="flex items-start justify-start gap-3 w-full">
                  <div className="h-[30px] w-[30px] lg:h-[48px] lg:w-[48px] rounded-full bg-white/20 animate-pulse"></div>
                  <div className="flex-1">
                    <div className="h-6 lg:h-8 w-3/4 bg-white/30 rounded-md animate-pulse"></div>
                    <div className="mt-3 flex flex-col sm:flex-row gap-x-3 gap-y-2 mb-5">
                      <div className="h-4 w-40 bg-white/20 rounded-md animate-pulse"></div>
                      <div className="h-4 w-32 bg-white/20 rounded-md animate-pulse"></div>
                      <div className="h-4 w-20 bg-white/20 rounded-md animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Image Skeleton */}
                <div className="w-full max-w-[680px] mt-[25px] lg:mt-[50px]">
                  <div className="w-full h-[250px] sm:h-[370px] bg-white/20 rounded-md animate-pulse"></div>

                  {/* Content Skeleton */}
                  <div className="mt-[20px] lg:mt-[30px] mb-10 lg:mb-12 space-y-3">
                    <div className="h-4 w-full bg-white/20 rounded-md animate-pulse"></div>
                    <div className="h-4 w-5/6 bg-white/20 rounded-md animate-pulse"></div>
                    <div className="h-4 w-4/6 bg-white/20 rounded-md animate-pulse"></div>
                    <div className="h-4 w-3/6 bg-white/20 rounded-md animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center gap-4 font-space">
            <div className="flex flex-col items-center px-2 w-[100%] md:w-[90%] md:overflow-hidden lg:mx-auto lg:w-[85%] lg:overflow-hidden">
              {/* Header */}
              <div className="flex items-start justify-start gap-3">
                <div>
                  <Link
                    to={"/news"}
                    className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full bg-[#E1E2E5] text-20 lg:h-[48px] lg:w-[48px]"
                  >
                    <button>{reactIcons.back}</button>
                  </Link>
                </div>
                <div>
                  <h1 className="generalFont text-white flex items-center justify-center gap-4 text-22 font-bold leading-6 lg:text-[30px] lg:leading-10">
                    {title || "Loading..."}
                  </h1>
                </div>
              </div>

              {/* Manual Swiper (Image/Video) */}
              <div className="w-full max-w-[680px] mt-[20px] lg:mt-[50px] relative">
                <div className=" flex flex-col sm:flex-row gap-x-3 gap-y-2  text-16 font-[400] text-white">
                  {sourceName && (
                    <div className="flex text-white items-center">
                      <img
                        loading="lazy"
                        src="/profile.png"
                        alt="author-image"
                        className="w-6 h-6 rounded-full"
                      />
                      {sourceUrl ? (
                        <span
                          onClick={() => window?.open(sourceUrl, "_blank")}
                          className="cursor-pointer text-white hover:underline font-semibold generalFont ml-2 capitalize"
                        >
                          {sourceName}
                        </span>
                      ) : (
                        <span className="font-semibold text-white generalFont ml-2 capitalize">
                          {sourceName}
                        </span>
                      )}

                      <span className="ml-2 md:flex hidden"> | </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    {createdAt && (
                      <div className="flex">
                        <span className="text-white">Published at - </span>
                        <span> {" " + moment(createdAt).format("ll")}</span>
                      </div>
                    )}
                  </div>
                </div>
                {media && media.length > 0 ? (
                  <>
                    <div className="rounded-md overflow-hidden">
                      {(() => {
                        const item = media[mediaIndex];
                        const mediaUrl = `${process.env.REACT_APP_WEB_API_URL}${item.url}`;
                        const isImage = item.mime.startsWith("image/");
                        return (
                          <div className="flex items-center justify-center w-full rounded-md mb-2">
                            {isImage ? (
                              <img
                                loading="lazy"
                                src={mediaUrl}
                                alt={item.alternativeText || "Media"}
                                className="w-full md:h-[400px] h-[200px] rounded-md object-contain"
                              />
                            ) : (
                              <video
                                src={mediaUrl}
                                controls
                                className="w-full md:h-[400px] h-[200px] rounded-md object-contain"
                              >
                                Your browser does not support the video tag.
                              </video>
                            )}
                          </div>
                        );
                      })()}
                    </div>

                    {/* Arrows */}

                    <div className="flex justify-center items-center gap-4 mt-4">
                      <button
                        onClick={() =>
                          setMediaIndex((prev) =>
                            prev === 0 ? media.length - 1 : prev - 1
                          )
                        }
                        className="bg-white text-red-600 rounded-full border px-4 py-1  shadow text-16 font-medium"
                      >
                        {reactIcons.leftArrow}
                      </button>
                      <div className="flex justify-center  space-x-2">
                        {media.map((_, i) => (
                          <div
                            key={i}
                            onClick={() => setMediaIndex(i)}
                            className={`h-2 w-2 rounded-full cursor-pointer ${
                              i === mediaIndex ? "bg-black" : "bg-gray-400"
                            }`}
                          ></div>
                        ))}
                      </div>
                      <button
                        onClick={() =>
                          setMediaIndex((prev) => (prev + 1) % media.length)
                        }
                        className="bg-white text-red-600 border px-4 py-1 rounded-full shadow text-16 font-medium"
                      >
                        {reactIcons.rightArrow}
                      </button>
                    </div>

                    {/* Pagination Dots */}
                  </>
                ) : (
                  <div className="flex items-center justify-center w-full rounded-md mb-2 bg-gray-300 max-h-[250px] sm:max-h-[370px] h-full">
                    No media
                  </div>
                )}

                {/* Blog Content */}
                <div className="source-serif mt-[20px] lg:mt-[30px] mb-10 lg:mb-12">
                  {description ? (
                    extractDomElements(description)
                  ) : (
                    <p>No content available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default NewDetails;

function extractDomElements(description) {
  const transform = (node) => {
    if (node.type === "tag") {
      const customClasses = {
        h1: "!inter-font !text-2xl sm:!text-3xl !mt-16 !font-semibold !tracking--003 !text-white !leading-[32px]",
        h2: "!inter-font !text-2xl sm:!text-3xl !mt-16 !font-semibold !tracking--003 !text-white !leading-[32px]",
        h3: "!inter-font !text-xl sm:!text-2xl !mt-12  !tracking--003 !text-white !leading-[32px]",
        p: "!tracking-wide !source-serif !text-18 md:!text-20 !tracking--003 !text-white !leading-[32px] !mt-[18px]",
        span: "!source-serif !tracking-wide !text-18 md:!text-20 !tracking--003 !text-white !leading-[32px]",
        ul: "!source-serif !list-disc !mt-6 !pl-5 !space-y-2",
        ol: "!source-serif !list-decimal !mt-6 !pl-5 !space-y-2",
        li: "!source-serif !text-18 md:!text-20 !text-white !tracking--003 !leading-[32px] !mt-3",
        a: "!source-serif !text-white !underline hover:!text-white",
        img: "!rounded-md !my-4",
        blockquote:
          "!border-l-4 !pl-4 md:!my-5 !my-3  !italic !text-gray-500 !border-gray-300"
      };
      const tag = node.name;
      const className = customClasses[tag] || "";
      if (className) {
        node.attribs.class = className;
      }
    }
  };
  return parse(description, { replace: transform });
}

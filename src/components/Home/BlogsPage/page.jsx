import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";

// ===== API =====
const CMS_URL = "https://cms.mstblockchain.com";

function SectionFade({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  // ===== FETCH BLOG =====
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(
          `${CMS_URL}/api/blogs?filters[slug][$eq]=${encodeURIComponent(
            slug
          )}&populate=*`
        );
        const data = await res.json();

        if (data.data?.length > 0) {
          // Handle both flattened & Strapi nested response
          setBlog(data.data[0]?.attributes || data.data[0]);
        } else {
          setBlog(null);
        }
      } catch (err) {
        console.error("Error fetching blog:", err);
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  // ===== LOADING =====
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading...
      </div>
    );
  }

  // ===== NOT FOUND =====
  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-xl font-semibold">Blog not found</p>
        <button
          onClick={() => navigate("/")}
          className="px-5 py-2 bg-black text-white rounded-full"
        >
          Go Home
        </button>
      </div>
    );
  }

  // ===== DATA MAPPING =====
  const title = blog.heading || "Untitled Blog";
  const excerpt = blog.subHeading || "";
  const category = blog.category || "TECH";

  const date = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  const imagePath =
    blog.cardImage?.url ||
    blog.cardImage?.data?.attributes?.url ||
    null;

  const imageUrl = imagePath
    ? `${CMS_URL}${imagePath}`
    : "https://images.unsplash.com/photo-1639762681485-074b7f938ba0";

  return (
    <main className="bg-white text-black min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-24 pb-16 md:px-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,45,0.10),transparent_35%)]" />

        <SectionFade className="relative mx-auto max-w-[90rem] space-y-6">
          {/* TITLE */}
          <h1 className="bungee-regular text-3xl md:text-5xl font-extrabold uppercase">
            {title}
          </h1>

          {/* META */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-black/60">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <User size={14} className="text-white" />
              </div>
              <span className="font-semibold">
                Masterstroke Technosoft
              </span>
            </div>

            <span>|</span>

            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-red-500" />
              <span>{date}</span>
            </div>

            <span>|</span>

            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold uppercase">
              #{category}
            </span>
          </div>
        </SectionFade>
      </section>

      {/* IMAGE */}
      <section className="mx-auto max-w-[100rem] px-6 pb-16 md:px-16">
        <SectionFade>
          <div className="relative w-full aspect-[16/7] max-h-[500px] overflow-hidden rounded-3xl">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1639762681485-074b7f938ba0";
              }}
            />
          </div>
        </SectionFade>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-4xl px-6 pb-20 md:px-16">
        <SectionFade>
          {/* TITLE BELOW */}
          <h2 className="bungee-regular text-xl md:text-2xl font-extrabold uppercase mb-6">
            {title}
          </h2>

          {/* TAGS */}
          <div className="flex items-center gap-2 text-black/50 mb-8 flex-wrap">
            <Tag size={14} className="text-red-500" />
            <span>#{category}</span>
          </div>

          {/* CONTENT */}
          <div className="space-y-6 text-black/70 text-lg leading-relaxed text-justify">
            {excerpt && (
              <p className="text-black font-semibold text-xl">
                {excerpt}
              </p>
            )}

            {blog.description ? (
              <div
                dangerouslySetInnerHTML={{ __html: blog.description }}
              />
            ) : (
              <p>No content available</p>
            )}
          </div>

          {/* BACK BUTTON */}
          <div className="mt-12 pt-8 border-t border-black/10">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-500 text-white font-semibold hover:scale-105 hover:bg-black transition-all"
            >
              <ArrowLeft size={18} />
              Back
            </button>
          </div>
        </SectionFade>
      </section>
    </main>
  );
}
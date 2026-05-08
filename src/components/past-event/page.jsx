"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react"; 

//Images
const images = [
  "/assets/past-events/DSC06331.JPG",
  "/assets/past-events/DSC06462.JPG",
  "/assets/past-events/DSC06474.JPG",
  "/assets/past-events/DSC06475.JPG",
  "/assets/past-events/DSC06563 (1).JPG",
  "/assets/past-events/DSC06563.JPG",
  "/assets/past-events/DSC06837.JPG",
  "/assets/past-events/DSC06910.JPG",
];

// HERO SECTION COMPONENT
function HeroSection({ onExplore }) {
  return (
    <section className="relative w-full h-[490px] flex items-center justify-center overflow-hidden pt-6">
      <div className="flex flex-col items-center text-center w-full px-4 p-0 m-0">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bungee-regular text-6xl md:text-6xl leading-tight text-black font-extrabold uppercase"
        >
          <span className="text-red-600">PAST</span>{' '}
          <span className="text-black">EVENTS</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="text-lg md:text-xl text-black max-w-2xl mb-8"
        >
          Relive the moments that defined MST. Explore our premium event gallery and discover the energy of our community.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.97 }}
          onClick={onExplore}
          className="px-6 py-3 rounded-full bg-black text-white bungee-regular text-lg shadow-lg hover:bg-red-600 hover:text-white hover:shadow-2xl transition"
        >
          Explore Gallery
        </motion.button>
      </div>
    </section>
  );
}


function ImageSlider() {
  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
  
   <div className="relative max-w-5xl mx-auto px-6 py-10 bg-black rounded-3xl">

      <motion.img
        key={index}
        src={images[index]}
        alt="event"
        className="w-full h-[420px] object-cover rounded-3xl shadow-lg"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* LEFT */}
      <button
        onClick={prevImage}
        className="absolute -left-12 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full hover:bg-red-600 transition"
      >
        <ArrowLeft />
      </button>

      {/* RIGHT */}
      <button
        onClick={nextImage}
        className="absolute -right-12 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full hover:bg-red-600 transition"
      >
        <ArrowRight />
      </button>
    </div>
  );
}


// IGNITE INFO SECTION
function IgniteInfoSection() {
  return (
    <section className="bg-white py-20 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bungee-regular text-4xl md:text-5xl text-black mb-8"
        >
          Ignite 2026: <span className="text-red-600">Mahabaleshwar Summit</span>
        </motion.h2>
        
        <p className="text-lg md:text-xl text-black/80 leading-relaxed mb-16">
          Ignite 2026 served as a pivotal strategic gathering focused on the technical evolution and operational scaling of the MST Blockchain ecosystem. Held in the high-altitude retreat of Mahabaleshwar, the event functioned as both a technical bootcamp and a governance forum.
        </p>

        <div className="grid md:grid-cols-2 gap-12 text-left">
          <div className="border-l-4 border-red-600 pl-6">
            <h3 className="bungee-regular text-xl text-black mb-4">Validator Training & Empowerment</h3>
            <p className="text-black/70 leading-relaxed">
              Intensive workshops were conducted to synchronize validators with updated consensus protocols. The focus remained on optimizing node performance, enhancing slashing protection measures, and ensuring network security during high-throughput periods.
            </p>
          </div>

          <div className="border-l-4 border-red-600 pl-6">
            <h3 className="bungee-regular text-xl text-black mb-4">MST Blockchain Roadmap</h3>
            <p className="text-black/70 leading-relaxed">
              Architects and developers presented the "Next-Gen" MST roadmap, highlighting transitions toward more modular architecture and improved cross-chain interoperability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PastEvents() {
  return (
    <div className="bg-white min-h-screen font-sans relative overflow-x-hidden scroll-smooth">

      <HeroSection onExplore={() => window.scrollTo({ top: 600, behavior: "smooth" })} />

      <ImageSlider />

      <IgniteInfoSection />
    </div>
  );
}
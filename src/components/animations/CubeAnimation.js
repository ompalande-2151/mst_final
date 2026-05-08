import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
const CubeAnimation = () => {
  const [key, setKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setKey((prevKey) => prevKey + 1);
    }, 20000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="relative w-[150px] h-[150px]" key={key}>
      <motion.img
        src="/images/dashboard/block.png"
        alt=""
        className="absolute z-20"
        initial={{ top: 0, left: "-518px", x: -30 }}
        animate={{
          top: [-518, 0, 0, -116, -116, 75],
          left: [-518, -518, -463, -353, -122, 44],
          x: [-30, -30, -30, -30, 0, 0]
        }}
        transition={{
          duration: 8,
          ease: "easeInOut",
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          delay: 0,
          repeatDelay: 10
        }}
      />
      <motion.img
        src="/images/dashboard/block.png"
        alt=""
        className="absolute z-10"
        initial={{ top: 0, left: "-518px", x: -30 }}
        animate={{
          top: [-518, 0, 0, -116, -116, 55],
          left: [-518, -518, -463, -353, -122, 10],
          x: [-30, -30, -30, -30, 0, 0]
        }}
        transition={{
          duration: 8,
          ease: "easeInOut",
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          delay: 2,
          repeatDelay: 8
        }}
      />
      <motion.img
        src="/images/dashboard/block.png"
        alt=""
        className="absolute z-10"
        initial={{ top: 0, left: "-518px", x: -30 }}
        animate={{
          top: [-518, 0, 0, -116, -116, 55],
          left: [-518, -518, -463, -353, -122, 76],
          x: [-30, -30, -30, -30, 0, 0]
        }}
        transition={{
          duration: 8,
          ease: "easeInOut",
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          delay: 4,
          repeatDelay: 6
        }}
      />
      <motion.img
        src="/images/dashboard/block.png"
        alt=""
        className="absolute z-10"
        initial={{ top: 0, left: "-518px", x: -30 }}
        animate={{
          top: [-518, 0, 0, -116, -116, 21],
          left: [-518, -518, -463, -353, -122, 10],
          x: [-30, -30, -30, -30, 0, 0]
        }}
        transition={{
          duration: 8,
          ease: "easeInOut",
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          delay: 6,
          repeatDelay: 4
        }}
      />
      <motion.img
        src="/images/dashboard/block.png"
        alt=""
        className="absolute z-10"
        initial={{ top: 0, left: "-518px", x: -30 }}
        animate={{
          top: [-518, 0, 0, -116, -116, 21],
          left: [-518, -518, -463, -353, -122, 76],
          x: [-30, -30, -30, -30, 0, 0]
        }}
        transition={{
          duration: 8,
          ease: "easeInOut",
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          delay: 8,
          repeatDelay: 2
        }}
      />
    </div>
  );
};

export default CubeAnimation;

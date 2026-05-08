import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import AOS from "aos";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ROBOT_IMAGES = {
  "center-open": "/images/home/mstBuddy/robot-eye-open.png",
  "center-close": "/images/home/mstBuddy/robot-eye-close.png",

  "left-open": "/images/home/mstBuddy/robot-eye-left.png",
  "left-close": "/images/home/mstBuddy/robot-eye-close.png",

  "right-open": "/images/home/mstBuddy/robot-eye-right.png",
  "right-close": "/images/home/mstBuddy/robot-eye-close.png",
};

const MstBuddy = () => {
  const { t } = useTranslation("homepage");
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const [directionTransform, setDirectionTransform] = useState("rotateY(0deg)");
  const [eyeDir, setEyeDir] = useState("center");
  const [isBlinking, setIsBlinking] = useState(false);

  const eyeState = `${eyeDir}-${isBlinking ? "close" : "open"}`;

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
    });

    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 350);
    }, 2500);

    return () => clearInterval(blinkInterval);
  }, []);

  const lookLeft = () => {
    setEyeDir("left");
    setDirectionTransform("rotateY(-6deg)");
    setPos({ x: -12, y: 0 });
  };

  const lookRight = () => {
    setEyeDir("right");
    setDirectionTransform("rotateY(6deg)");
    setPos({ x: 12, y: 0 });
  };

  const lookCenter = () => {
    setEyeDir("center");
    setDirectionTransform("rotateY(0deg)");
    setPos({ x: 0, y: 0 });
  };

  return (
    <section className="relative text-white font-orbitron bg-gradient-to-r from-[#460513a4] via-black/80 to-black backdrop-blur-lg overflow-hidden">
      <div className="relative max-w-[1600px] px-5 lg:px-10 pxxl:px-0 mx-auto py-[40px] md:py-[70px] sm:pt-[50px] sm:pb-[90px] box-border">
        <h2
          data-aos="fade-right"
          className="font-48 mb-10 text-center md:text-left"
        >
          {t("MST_Buddy_Assistance")}
        </h2>

        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div
            data-aos="fade-right"
            onMouseEnter={lookLeft}
            onMouseLeave={lookCenter}
            className="rounded-2xl max-w-lg bg-[#000000B0] p-6 shadow-[inset_0_0_40px_rgba(53,3,14,0.69)] backdrop-blur transition-transform duration-300 hover:-translate-y-1"
          >
            <h3 className="border-l-[4px] leading-none rounded-r-[8px] border-[#FF0000] pl-2 font-orbitron font-new-20">
              {t("Buddy_Card_1_Title")}
            </h3>
            <p className="mt-2 font-inter font-new-16 text-primary-400">
              {t("Buddy_Card_1_Desc")}
            </p>
          </div>

          <div
            data-aos="fade-left"
            onMouseEnter={lookRight}
            onMouseLeave={lookCenter}
            className="rounded-2xl max-w-lg bg-[#000000B0] p-6 shadow-[inset_0_0_29px_rgba(53,3,14,0.69)] backdrop-blur transition-transform duration-300 hover:-translate-y-1"
          >
            <h3 className="border-l-[4px] leading-none rounded-r-[8px] border-[#FF0000] pl-2 font-orbitron font-new-20">
              {t("Buddy_Card_2_Title")}
            </h3>
            <p className="mt-2 font-inter font-new-16 text-primary-400">
              {t("Buddy_Card_2_Desc")}
            </p>
          </div>
        </div>

        <div
          data-aos="zoom-in"
          className="relative mx-auto my-8 md:mb-8 w-[200px] lg:w-[260px] xl:w-[360px] perspective-[900px]"
        >
          <motion.img
            src={ROBOT_IMAGES[eyeState]}
            alt="MST Buddy Bot"
            className="pointer-events-none w-full rounded-xl"
            animate={{
              x: pos.x,
              y: pos.y,
              transform: `${directionTransform} translateZ(6px)`,
            }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 14,
            }}
          />
        </div>

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:justify-between p-2">
          <div
            data-aos="fade-up"
            onMouseEnter={lookLeft}
            onMouseLeave={lookCenter}
            className="w-full max-w-lg rounded-2xl bg-[#000000B0] shadow-[inset_0_0_29px_rgba(53,3,14,0.69)] p-6 backdrop-blur transition-transform duration-300 hover:-translate-y-1"
          >
            <h3 className="border-l-[4px] leading-none rounded-r-[8px] border-[#FF0000] pl-2 font-orbitron font-new-20">
              {t("Buddy_Card_3_Title")}
            </h3>
            <p className="mt-2 font-inter font-new-16 text-primary-400">
              {t("Buddy_Card_3_Desc")}
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="150"
            onMouseEnter={lookRight}
            onMouseLeave={lookCenter}
            className="w-full max-w-lg rounded-2xl bg-[#000000B0] shadow-[inset_0_0_29px_rgba(53,3,14,0.69)] p-6 backdrop-blur transition-transform duration-300 hover:-translate-y-1"
          >
            <h3 className="border-l-[4px] leading-none rounded-r-[8px] border-[#FF0000] pl-2 font-orbitron font-new-20">
              {t("Buddy_Card_4_Title")}
            </h3>
            <p className="mt-2 font-inter font-new-16 text-primary-400">
              {t("Buddy_Card_4_Desc")}
            </p>
          </div>
        </div>

        <div className="mt-16">
          <div
            className="p-[1px] group rounded-[18px] w-fit mx-auto"
            style={{
              background:
                "linear-gradient(90deg, #FF0101 0%, #C20000 50%, #FFFFFF 100%)",
            }}
          >
            <Link
              to={"https://buddy.mstblockchain.com/"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-[8px] sm:gap-[10px] text-[14px] sm:text-[16px] py-2 sm:py-2 px-5 sm:px-7 font-orbitron font-medium rounded-[18px] bg-[#400000] text-white transition-colors duration-300 hover:bg-[#5a0000] active:bg-[#2e0000]"
            >
              {t("Start_With_Buddy", "Start with MST Buddy")}
              <span>
                <img
                  loading="lazy"
                  src="/images/rightArrow.svg"
                  className="w-5 group-hover:translate-x-1 ease-in-out transition-all"
                  alt=""
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MstBuddy;

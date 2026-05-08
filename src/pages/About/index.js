import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
const data1 = [
  {
    head: "Empowering a Fair Future",
    para: "We believe everyone deserves access to a fair, decentralized digital ecosystem, where blockchain unlocks opportunities for value creation and ownership worldwide.",
    image: "/images/about/j1.png"
  },
  {
    head: "Community as Our Core",
    para: "Our commitment lies in fostering a growing ecosystem by supporting developers, partners, and users, as they collectively drive blockchain innovation.",
    image: "/images/about/j2.png"
  },
  {
    head: "Transforming the World Through Blockchain",
    para: "We are dedicated to accelerating the adoption of blockchain technology, bringing tangible benefits and real-world solutions through decentralized networks.",
    image: "/images/about/j3.png"
  },
  {
    head: "Advancing Security and Decentralization",
    para: "We believe in building protocols that enhance security and decentralization, ensuring that our blockchain scales efficiently while empowering a global community of participants.",
    image: "/images/about/j4.png"
  }
];
const data2 = [
  {
    head: "Mahendra Dhomase",
    para: "Founder & CEO",
    Ximg: "/images/about/xImg.png",
    Limg: "/images/about/linkedImg.png",
    twitter: "https://x.com/MahendraDhomase",
    linkedin: "https://www.linkedin.com/in/mahendra-dhomase/"
  },

  {
    head: "Pramod Borate",
    para: "Co-founder & Director",
    image: "/images/about/x.png",
    linkedin: "https://www.linkedin.com/in/pramod-borate/",
    twitter: "https://x.com/pramodbofficial"
  }
];

const About = () => {
  const variants = {
    hidden: { opacity: 0, y: -100 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about-us" className="lg:container">
      <div className="mt-10 grid grid-cols-1 lg:mt-20 lg:grid-cols-2">
        <div className="my-auto">
          <h1 className="mb-5 text-center text-[40px] font-bold leading-[80px] md:text-[50px] lg:mb-10 lg:text-left lg:text-[70px] text-white">
            Building <span className="text-primary-200">The Trust</span>
          </h1>
          <p className="mx-3 mb-20 text-center text-18 font-medium leading-6 lg:mb-10 lg:text-left text-[#f2f2f2]">
            MST Blockchain is built by a team of visionary developers and
            innovators who shared a relentless belief in the transformative
            power of decentralization. United by a commitment to transparency
            and security, we collaborate with a global community of validators,
            developers, and Netizens to reshape the digital landscape. Our
            decentralized protocol invites participation from anyone, offering a
            SARAL and secure platform access for creating real-world value and
            fostering a future driven by collaboration and trust.
          </p>
          <p className="text-center text-[32px] font-semibold leading-10 lg:text-left text-[#f2f2f2]">
            Join us as we lead the charge towards a more equitable digital
            future.
          </p>
        </div>
        <div className="flex items-center justify-center lg:justify-end">
          <div className="relative h-[400px] w-[400px] xl:h-[378px] xl:w-[540px]">
            <motion.img
              src="/images/about/hero/hero-1.png"
              alt=""
              className="absolute bottom-[-37px] right-[18px] w-[180px] xl:bottom-[-34px] xl:right-[86px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 0.6 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-2.png"
              alt=""
              className="absolute bottom-[-50px] left-0 right-0"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 1.5 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-3.png"
              alt=""
              className="absolute bottom-0 left-[calc(50%-125px)] right-0 w-[250px] xl:left-[calc(50%-156px)] xl:w-[312px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 3 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-4.png"
              alt=""
              className="absolute bottom-[75px] left-[calc(50%-125px)] right-0 w-[250px] xl:bottom-[90px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 4.5 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-5.png"
              alt=""
              className="absolute bottom-[160px] left-[calc(50%-125px)] right-0 w-[250px] xl:bottom-[180px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 6 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-6.png"
              alt=""
              className="absolute bottom-[250px] left-[calc(50%-60px)] right-0 w-[120px] xl:bottom-[270px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 7.5 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-7.png"
              alt=""
              className="absolute bottom-[20px] right-[10px] w-[87px] xl:right-[55px] xl:w-[100px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 9 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-8.png"
              alt=""
              className="absolute bottom-[125px] left-[10px] w-[87px] xl:left-[55px] xl:w-[100px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 9.5 }}
              variants={variants}
            />
            <motion.img
              src="/images/about/hero/hero-9.png"
              alt=""
              className="absolute bottom-[125px] right-[10px] w-[87px] xl:right-[55px] xl:w-[100px]"
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: 11 }}
              variants={variants}
            />
          </div>
        </div>
      </div>

      <div>
        <h1 className="mt-20 text-center text-[40px] font-bold leading-[50px] lg:text-[55px] lg:leading-[80px] text-white">
          Founders of
          <span className="text-primary-200"> MST Blockchain </span>
        </h1>
        <p className="text-center text-[#f2f2f2]">
          &quot;Visionaries at the Helm Connect with Our Founders&quot;
        </p>

        <div className="mt-10">
          <div className="grid grid-cols-1 gap-x-4 gap-y-2 lg:grid-cols-2">
            {data2.map((item, index) => (
              <div
                className="hover-effect group relative mx-2 grid grid-cols-3 overflow-hidden bg-black text-white transition-all duration-300"
                key={index}
              >
                <div className="col-span-2 p-10">
                  <h2 className="z-50 mb-5 text-[32px] font-medium text-white">
                    {item.head}
                  </h2>
                  <p className="z-50 text-24 text-white">{item.para}</p>
                </div>
                <div className="animate-right-to-right flex items-start justify-end gap-3 p-5">
                  <Link
                    target="_blank"
                    to={item.twitter}
                    className="flex-center group-hover:flex"
                  >
                    <img loading="lazy" src="/images/about/xImg.png" alt="" />
                  </Link>
                  <Link
                    target="_blank"
                    to={item.linkedin}
                    className="flex-center group-hover:flex"
                  >
                    <img
                      loading="lazy"
                      src="/images/about/linkedImg.png"
                      alt=""
                    />
                  </Link>
                </div>

                <div className="!absolute -bottom-5 -right-5 z-10 h-10 w-10 rotate-45 bg-primary-200"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h1 className="mt-20 text-center text-[40px] font-bold lg:text-[60px] text-white">
          Our Beliefs
        </h1>
        <div className="mt-5 grid grid-cols-1 gap-5 py-6 lg:mt-10 lg:grid-cols-2 lg:gap-10">
          {data1.map((item, index) => (
            <div
              className="flex cursor-pointer flex-col items-start gap-3 rounded-[30px] bg-white p-10 transition-shadow duration-500 hover:shadow-[0px_20px_60px_0px_#D1D1D159]"
              key={index}
            >
              <div className="mb-3 h-20 w-20">
                <img
                  loading="lazy"
                  src={item.image}
                  className="h-full w-full object-cover"
                  alt=""
                />
              </div>
              <h3 className="text-18 font-bold leading-[56px] text-[#1A1A1A] lg:text-[22px]">
                {item.head}
              </h3>
              <p className="text-14 leading-[25px] text-[#6C6C6E] lg:text-16">
                {" "}
                {item.para}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

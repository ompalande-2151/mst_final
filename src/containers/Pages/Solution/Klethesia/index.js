import ImageText from "../../../../components/Solution/ImageText";
import React from "react";
import { imageUrl } from "../../../../utils/apiHandlers";

const Klethesia = () => {
  return (
    <section className="">
      <div className="bg-primary-200">
        <div className="grid min-h-[700px] gap-5 wlg:grid-cols-2">
          <div className="flex-center">
            <div className="max-w-[650px] px-3 pt-14 wlg:pl-10 wlg:pt-0">
              <h1 className="p-solution-head">
                Setting the Standard for Truth in Gaming
              </h1>
              <p className="p-solution-para">
                Klethesia symbolizes a paradigm shift in how we approach
                fairness and transparency in slot games. By establishing an
                immutable standard for RTP validation and jackpot rewards, it
                creates a decentralized system that rewards truth and
                transparency. No oversight required, no manipulation
                possible—just pure, verifiable gameplay. Every big win is proof
                of an unshakable trust in the system, ensuring that players
                engage in games with full confidence and platforms thrive in an
                ecosystem built on equitable rewards and integrity.
              </p>
            </div>
          </div>
          {/* <div className="relative hidden items-end justify-center wlg:flex">
            <div className="ax-center absolute -bottom-20 h-full w-full">
              <img src="/images/Solution/kles1.png" alt="" />
            </div>
          </div> */}
          <div className="relative mx-auto wlg:mx-0">
            <div className="h-full w-full max-w-[500px] wlg:absolute wlg:-bottom-20 wlg:left-1/2 wlg:max-w-none wlg:-translate-x-1/2">
              <img
                loading="lazy"
                src={imageUrl + "/images/Solution/kles1.png"}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1550px]">
        <div className="my-20">
          <ImageText
            head="Unbiased Jackpot Mechanics"
            para="With decentralized verification, jackpot distribution is immune to tampering by any central authority. Every big win is transparently recorded, ensuring a fair and verifiable gaming experience."
            imageDir="left"
            imgSrc={imageUrl + "/images/Solution/kles2.png"}
          />
        </div>
        <div className="my-20">
          <ImageText
            head="Immutable RTP Monitoring"
            para="Klethesia protocol ensures the RTP is not only declared but constantly validated and securely stored on MST Blockchain. This creates an irrefutable proof of fairness for each game, giving players peace of mind."
            imageDir="right"
            imgSrc={imageUrl + "/images/Solution/kles3.png"}
          />
        </div>
      </div>

      <div className="my-20 bg-primary-200">
        <h1 className="px-10 py-10 text-center text-26 font-bold leading-[40px] text-white wlg:px-20 wlg:text-[32px] wlg:leading-[48px]">
          Play Fair with Klethesia: Where Transparency Meets the Big Win!
        </h1>
      </div>
    </section>
  );
};

export default Klethesia;

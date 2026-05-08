import ImageText from "../../../../components/Solution/ImageText";
import React from "react";
import { imageUrl } from "../../../../utils/apiHandlers";

const FortunX = () => {
  return (
    <section className="">
      <div className="bg-primary-200">
        <div className="grid min-h-[700px] gap-5 wlg:grid-cols-2">
          <div className="flex-center">
            <div className="max-w-[650px] px-3 pt-14 wlg:pl-10 wlg:pt-0">
              <h1 className="p-solution-head">
                A Protocol To Level Up The Gaming Industry
              </h1>
              <p className="p-solution-para">
                In a world where trust in gaming outcomes is paramount, FortunX
                stands as a protocol designed to transform RNG-based games such
                as lotteries, Lotto, Mega Millions, and Powerballs.
              </p>
            </div>
          </div>
          {/* <div className="relative hidden wlg:block">
            <div className="ax-center absolute -bottom-10 h-full w-full">
              <img src="/images/Solution/fortun1.png" alt="" />
            </div>
          </div> */}
          <div className="relative ml-auto wlg:ml-0">
            <div className="h-full w-full max-w-[500px] wlg:absolute wlg:-bottom-36 wlg:left-1/2 wlg:max-w-none wlg:-translate-x-1/2">
              <img
                loading="lazy"
                src={imageUrl + "/images/Solution/fortun1.png"}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1550px]">
        <div className="mx-3 mt-10 max-w-[950px] wsm:mx-10 wlg:mx-7 wlg:mt-56 wxl:mx-12">
          <p className="text-18 font-semibold leading-7 wlg:text-22">
            Traditional gaming systems rely on centralized networks, leaving
            players in the dark about the fairness and integrity of the Random
            Number Generation (RNG) processesand the claims of fair play is
            again depending on third party audits where things are again
            centralised. With FortunX, we aim to illuminate the fairness by
            providing transparency and decentralization.
          </p>
          <button className="mt-5 bg-primary-200 px-5 py-2 font-poppins text-16 font-medium text-white">
            Button
          </button>
        </div>
        <div className="my-10 wlg:my-20">
          <ImageText
            head="Fairness"
            para="Unlike traditional gaming models, which operate under centralized control, FortunX operates on a decentralized network. This decentralization mitigates the risk of manipulation and ensures that no single entity has the power to influence game outcomes. For instance, in 2020, a major online lottery scandal revealed how centralized systems could be exploited. FortunX aims to eliminate such vulnerabilities."
            imageDir="left"
            imgSrc={imageUrl + "/images/Solution/fortun2.png"}
          />
        </div>
        <div className="my-10 wlg:my-20">
          <ImageText
            head="Core Transparency"
            para="Designed specifically for RNG games, FortunX employs advanced cryptographic algorithms and consensus mechanisms to ensure the integrity of each game. This creates a fair gaming environment, as every draw is independently verified. For example, research shows that implementing decentralized protocols can increase player trust by up to 40%, significantly impacting player retention."
            imageDir="right"
            imgSrc={imageUrl + "/images/Solution/fortun3.png"}
          />
        </div>
      </div>

      <div className="my-20 bg-primary-200">
        <h1 className="px-10 py-10 text-center text-26 font-bold leading-[40px] text-white wlg:px-20 wlg:text-[32px] wlg:leading-[48px]">
          FortunX is not just a protocol; It&apos;s a commitment to redefining
          RNG gaming.
        </h1>
      </div>
    </section>
  );
};

export default FortunX;

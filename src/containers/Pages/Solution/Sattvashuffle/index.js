import ImageText from "../../../../components/Solution/ImageText";
import React from "react";
import { imageUrl } from "../../../../utils/apiHandlers";

const Sattvashuffle = () => {
  return (
    <section className="">
      <div className="bg-primary-200">
        <div className="relative grid min-h-[700px] gap-5 wlg:grid-cols-2">
          <img
            loading="lazy"
            src={imageUrl + "/images/Solution/satva2.png"}
            className="absolute -bottom-[500px] left-10 hidden wlg:block wlg:max-w-[700px]"
            alt=""
          />
          <div className="flex-center">
            <div className="max-w-[650px] px-3 pt-14 wlg:pl-10 wlg:pt-0">
              <h1 className="p-solution-head">
                Bringing Integrity Into Card Gaming
              </h1>
              <p className="p-solution-para">
                In card games like poker and rummy, fairness in card
                distribution is essential for building trust among players.
                Traditional centralized platforms often leave room for
                doubt—could the dealer be manipulating the game for personal or
                platform gain? This uncertainty creates a lack of trust, which
                can diminish the overall gaming experience.
              </p>
            </div>
          </div>
          {/* <div className="relative hidden wlg:block">
            <div className="ax-center absolute -bottom-10 h-full w-full">
              <img src="/images/Solution/satva1.png" alt="" />
            </div>
          </div> */}
          <div className="relative ml-auto wlg:ml-0">
            <div className="h-full w-full max-w-[500px] wlg:absolute wlg:-bottom-36 wlg:left-1/2 wlg:max-w-none wlg:-translate-x-1/2">
              <img
                loading="lazy"
                src={imageUrl + "/images/Solution/satva1.png"}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1550px]">
        <div className="mx-auto mt-10 grid wlg:mt-[400px] wlg:grid-cols-2">
          <div className="mx-3 flex flex-col justify-center wsm:mx-10">
            <p className="mb-5 text-18 font-semibold leading-7 wlg:text-22">
              <span className="text-primary-200"> Sattva Shuffle,</span> a new
              protocol designed for card games, guarantees pure, unbiased
              shuffling through decentralized technology. By utilizing
              blockchain, the entire process becomes transparent and immutable.
              Players can trust that every shuffle is genuinely random and that
              no one, not even the dealer or platform, can influence the
              outcome. This approach reduces the risk of bias and ensures that
              all players are competing on a level playing field.
            </p>
            <p className="text-18 font-semibold leading-7 wlg:text-22">
              With <span className="text-primary-200"> Sattva Shuffle, </span>we
              aim to eliminate any hidden advantage, making card games
              transparent, trustworthy, and fair—restoring the integrity of the
              game.
            </p>
          </div>
          <div className="flex-center">
            <img
              loading="lazy"
              src={imageUrl + "/images/Solution/satva3.png"}
              alt=""
            />
          </div>
        </div>

        <div className="my-20">
          <ImageText
            head="Global Accessibility and Compliance"
            para="MST Blockchain’s decentralized nature allows gaming platforms to operate globally, overcoming cross-border regulatory challenges, and reducing operational risks."
            imageDir="left"
            imgSrc={imageUrl + "/images/Solution/satva5.png"}
          />
        </div>
        <div className="my-20">
          <ImageText
            head="Immutable Records"
            para="Every shuffle and card distribution is permanently logged on MST Blockchain, providing verifiable proof of fair play that cannot be altered or erased."
            imageDir="right"
            imgSrc={imageUrl + "/images/Solution/satva4.png"}
          />
        </div>
      </div>

      <div className="my-20 bg-primary-200">
        <h1 className="px-10 py-10 text-center text-26 font-bold leading-[40px] text-white wlg:px-20 wlg:text-[32px] wlg:leading-[48px]">
          Sattva Shuffle, Taking Card Games To A Whole New Level.
        </h1>
      </div>
    </section>
  );
};

export default Sattvashuffle;

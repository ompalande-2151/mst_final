import ImageText from "../../../../components/Solution/ImageText";
import React from "react";
import { imageUrl } from "../../../../utils/apiHandlers";

const Gaming = () => {
  return (
    <section className="">
      <div className="bg-primary-200">
        <div className="grid min-h-[700px] gap-5 wlg:grid-cols-2">
          <div className="flex-center">
            <div className="max-w-[650px] px-3 pt-14 wlg:pl-10 wlg:pt-0">
              <h1 className="p-solution-head">The Next Evolution Of Gaming</h1>
              <p className="p-solution-para">
                MST Blockchain is reshaping the gaming industry by providing a
                decentralized infrastructure that benefits both game developers
                and players. By utilizing blockchain&apos;s inherent
                transparency, security, and fairness, MST addresses key
                challenges such as asset ownership, fraud, and algorithmic bias.
                This innovative approach ensures a trustless, secure gaming
                ecosystem where players and platforms can interact to reshape
                the future of gaming.
              </p>
            </div>
          </div>
          <div className="relative ml-auto wlg:ml-0">
            <div className="h-full w-full max-w-[500px] wlg:absolute wlg:-bottom-36 wlg:left-1/2 wlg:max-w-none wlg:-translate-x-1/2">
              <img
                loading="lazy"
                src={imageUrl + "/images/Solution/gaming1.png"}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-[1550px] wlg:mx-10 wlg:grid-cols-2 wxl:mt-[400px]">
        <div className="order-2 flex items-center justify-center p-3 wlg:order-1 wlg:justify-start">
          <img
            loading="lazy"
            src={imageUrl + "/images/Solution/gamingImg2.png"}
            alt=""
          />
        </div>
        <div className="flex flex-col justify-center p-3 wsm:mx-10 wlg:order-2 wlg:mx-0">
          <h1 className="mb-3 text-[40px] font-bold leading-[80px] wlg:text-[50px] wxl:text-[60px]">
            Zero Audit
          </h1>
          <p className="text-18 leading-[35px] wmd:text-20 wlg:text-24">
            MST Blockchain’s{" "}
            <span className="font-medium text-primary-200">
              zero audit model
            </span>{" "}
            eliminates the need for traditional auditing processes. By operating
            on a decentralized ledger, all in-game transactions and outcomes are
            recorded immutably, allowing for real-time transparency without the
            need for external auditors. This approach drastically reduces
            operational costs and improves efficiency, letting platforms focus
            on delivering great gaming experiences.
          </p>
        </div>
      </div>
      <div className="my-20 flex items-center justify-center">
        <ImageText
          head="Quantum Role"
          para="MST Blockchain introduces a Quantum Role technology, ensuring that all gaming outcomes—especially in games like slots—are completely transparent and fair. Players can verify each roll, spin, or outcome, establishing an unshakable level of trust. With MST, game randomness becomes a provable, tamper-free process, giving players confidence in the fairness of the game which is empowered by Zro audit."
          imageDir="right"
          imgSrc={imageUrl + "/images/Solution/gamingImg3.png"}
        />
      </div>
    </section>
  );
};

export default Gaming;

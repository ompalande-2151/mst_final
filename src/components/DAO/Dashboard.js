import React from "react";
import { reactIcons } from "../../utils/icons";

function Dashboard({ totalGovSupply }) {
  const socialLinks = [
    {
      name: "Twitter",
      icon: reactIcons.twitter,
      url: "https://x.com/MSTBlockchain"
    },
    {
      name: "Facebook",
      icon: reactIcons.fb,
      url: "https://www.facebook.com/MSTBlockchainOfficial"
    },
    {
      name: "Instagram",
      icon: reactIcons.instagram,
      url: "https://www.instagram.com/mstblockchain/"
    },
    {
      name: "LinkedIn",
      icon: reactIcons.linkedIn,
      url: "https://www.linkedin.com/company/mstblockchain/"
    }
    // {
    //   name: "YouTube",
    //   icon: reactIcons.youtube,
    //   url: "https://www.youtube.com/@MST_Blockchain"
    // }
  ];
  return (
    <div>
      <div className="flex flex-wrap md:gap-3 gap-2  mb-3">
        <div className="flex h-12 items-center gap-2 px-2 md:px-4  border border-red-600  button-gradient-bg rounded-[8px] shadow-sm md:text-sm text-12 font-semibold text-white">
          MST Blockchain
          <img
            loading="lazy"
            src="/arrow-top.png"
            alt="arrow"
            className="h-5 ms:flex hidden w-5"
          />
        </div>

        <div className="px-2 md:px-4   flex h-12 items-center border border-red-600  button-gradient-bg rounded-[8px] shadow-sm md:text-sm text-12 font-semibold text-white">
          ERC20
        </div>

        <div className="px-2 md:px-4   flex h-12 items-center border border-red-600  button-gradient-bg rounded-[8px] shadow-sm md:text-sm text-12 font-semibold text-white">
          {totalGovSupply?.toLocaleString()} Supply
        </div>
      </div>
      <div
        className="text-white rounded-xl p-3 md:p-6 shadow-md space-y-4 bg-cover bg-center border border-red-600"
        //eslint-disable-next-line
        style={{ backgroundImage: `url('/home-banner.png')` }}
      >
        <div className="text-white">
          <div className="flex justify-between">
            <div className="mb-8">
              <div className="  flex justify-center  w-8 h-8 md:w-12 md:h-12 items-center border border-red-600   bg-white rounded-[8px] shadow-sm text-sm font-semibold text-white">
                <img
                  loading="lazy"
                  src="/logo1.png"
                  alt="MST Icon"
                  className="md:h-7 md:w-7 w-5 h-5"
                />
              </div>
            </div>
            <div className="flex gap-2 md:gap-3">
              {socialLinks.map((item, index) => (
                <div
                  key={index}
                  onClick={() => window?.open(item.url, "_blank")}
                  className="w-8 h-8 md:w-12 md:h-12 rounded-full cursor-pointer border border-red-600 flex items-center justify-center text-pink-100 md:text-24 text-18"
                  title={item.name}
                >
                  {item.icon}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center mt-3 gap-3">
            <h2 className="text-[22px] font-semibold text-white">
              MST BLOCKCHAIN
            </h2>
          </div>
          {/* <p className="text-xs text-white mt-2">
            <span className="text-white font-light">Sponsored:</span> Stake:
            200% Bonus, 75k Raffle, Best VIP Program, Instant Withdrawals -
            Provably Fair.{" "}
            <a href="#" className="underline text-blue-600">
              Claim Bonus
            </a>
          </p> */}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

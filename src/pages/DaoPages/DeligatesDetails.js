import React, { useEffect, useRef, useState } from "react";
import { FaCopy, FaRegCopy } from "react-icons/fa";
import { BiShareAlt } from "react-icons/bi";
import { TbWorldWww } from "react-icons/tb";
import { reactIcons } from "../../utils/icons";
import { useNavigate } from "react-router-dom";
import DelegateProposalTable from "../../components/DAO/DelegateProposalTable";

const statTabs = [
  { label: "Voting Power", value: "1.36M" },
  { label: "Received Delegations", value: "32" },
  { label: "Proposals created", value: "0" }
];
function DeligatesDetails() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Voting Power");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const activeButton = containerRef.current?.querySelector(
      `button[data-tab="${activeTab}"]`
    );
    if (activeButton) {
      setIndicatorStyle({
        left: activeButton.offsetLeft,
        width: activeButton.offsetWidth
      });
    }
  }, [activeTab]);

  return (
    <div className="text-sm font-rubik">
      <div className=" text-white font-sans ">
        <div className="straight-gradient-bg px-4 md:px-36 py-8 border-b border-red-600">
          <div className="flex items-center gap-2 text-white text-base font-medium">
            <span
              onClick={() => navigate("/portal/dao")}
              className="text-[22px] cursor-pointer"
            >
              {reactIcons.home}
            </span>
            {reactIcons.rgtArrow}
            <span
              className="cursor-pointer"
              onClick={() => navigate("/portal/dao/delegates")}
            >
              Delegates
            </span>
            {reactIcons.rgtArrow}
            <span className="bg-custom-gradient px-4 py-1 rounded-xl">
              Delegate Details
            </span>
          </div>

          {/* Title and Actions */}
          <div className="flex mt-2 md:flex-row flex-col  justify-between items-start md:items-center gap-4 text-white">
            <div className="flex items-center gap-4 py-4 rounded-lg">
              {/* Avatar */}
              <img
                loading="lazy"
                src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                alt="avatar"
                className="w-12 h-12 rounded-full"
              />

              {/* Address and ID */}
              <div>
                <div className="text-white font-bold text-lg">
                  0xE584...eCDa
                </div>
                <div className="flex items-center gap-2 text-white text-sm mt-1">
                  <FaRegCopy />
                  <span>ID 228737...6630</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 md:py-4 py-0  relative">
              <button className="button-gradient-bg border text-white border-red-600 px-4 py-2 text-sm rounded flex items-center gap-2">
                Delegate
              </button>
              <div className="relative group">
                <button className="button-gradient-bg px-4 py-3 rounded border border-red-600">
                  {reactIcons.share}
                </button>

                {/* Dropdown */}
                <div className="absolute top-full pt-2 right-0 w-56 shadow-lg hidden group-hover:block z-10">
                  <ul className="text-sm bg-white text-black border border-red-600 rounded-lg shadow-lg">
                    {[
                      {
                        icon: <FaCopy className="text-gray-600" />,
                        label: "Copy URL"
                      },
                      {
                        icon: <BiShareAlt className="text-gray-600" />,
                        label: "Share to Farcaster"
                      },
                      {
                        icon: <BiShareAlt className="text-gray-600" />,
                        label: "Share to Lens"
                      },
                      {
                        icon: <TbWorldWww className="text-gray-600" />,
                        label: "View on Block Explorer"
                      }
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="px-4 py-2 cursor-pointer flex items-center gap-2 hover:text-white hover:bg-gradient-to-r hover:from-black hover:via-red-900 hover:to-black"
                      >
                        {item.icon} {item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" px-4 md:px-36 py-8 ">
          {/* <div className="flex border-b mb-10 border-red-900 space-x-4">
            {statTabs.map((tab) => {
              const isActive = activeTab === tab.label;

              return (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(tab.label)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-t-md text-sm font-medium transition-all duration-200
              ${
                isActive
                  ? "deep-gradient-bg text-white border-b-2 border-white"
                  : "text-white"
              }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full
                ${
                  isActive
                    ? "bg-white text-black"
                    : "bg-white bg-opacity-10 border border-white"
                }`}
                  >
                    {tab.value}
                  </span>
                </button>
              );
            })}
          </div> */}
          <div className="relative mb-10 border-b border-red-900">
            {/* Sliding background */}
            <div
              className="absolute top-0 h-full deep-gradient-bg text-white border-b-2 border-white rounded-t-md transition-all duration-300 ease-in-out"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width
              }}
            ></div>

            <div ref={containerRef} className="relative z-10 flex space-x-4">
              {statTabs.map((tab) => {
                const isActive = activeTab === tab.label;

                return (
                  <button
                    key={tab.label}
                    data-tab={tab.label}
                    onClick={() => setActiveTab(tab.label)}
                    className={`relative flex flex-col md:flex-row md:gap-0 gap-1.5 items-center space-x-2 px-4 py-2 rounded-t-md text-sm font-medium transition-all duration-200
              ${isActive ? "text-white" : "text-white"}`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full
                ${isActive ? "bg-white text-black" : "bg-white   text-black"}`}
                    >
                      {tab.value}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <DelegateProposalTable />
        </div>

        {/* Result Section */}
      </div>
    </div>
  );
}

export default DeligatesDetails;

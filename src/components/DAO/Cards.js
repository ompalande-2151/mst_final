import React, { useEffect, useState } from "react";
import { reactIcons } from "../../utils/icons";
import { formatCompactNumber } from "../../utils/constants";
import { daoGetReq } from "../../utils/apiHandlers";
import Spinner from "../loaders/Spinner";

function Card({ totalNodes }) {
  const [isLoading, setIsLoading] = useState(false);
  const [analyticsData, setAnalyticsData] = useState({});

  const getAnalytics = async () => {
    setIsLoading(true);
    const res = await daoGetReq("/analytics");
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      setAnalyticsData(data?.data);
    } else {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAnalytics();
  }, []);

  const cardsData = [
    {
      title: "Delegates",
      value: analyticsData?.addressCount || 0,
      desc: `${formatCompactNumber(
        analyticsData?.totalVotingPower
      )} token holders`,
      icon: "/stats-1.png"
    },
    {
      title: "Proposals",
      value: analyticsData?.totalProposals || 0,
      desc:
        Number(analyticsData?.activeProposals) == 0
          ? "No active proposals"
          : `${analyticsData?.activeProposals || 0} active proposals`,
      icon: "/stats-3.png"
    },
    {
      title: "Total Validators",
      value: totalNodes || 0,
      desc: `${totalNodes} Active Nodes`,
      icon: "/stats-2.png"
    }
  ];

  return (
    <>
      {isLoading && <Spinner />}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cardsData.map((item, index) => (
          <div
            key={index}
            className="relative p-4 border border-red-600 rounded-xl deep-gradient-bg"
          >
            <div className="absolute top-2 right-2 text-white text-[22px]">
              {reactIcons?.goArrow}
            </div>
            <p className="text-white font-medium text-18 mb-1">{item.title}</p>
            <p className="text-white text-xl font-bold">{item.value}</p>
            <div className="flex items-center gap-2 mt-3 text-sm font-medium text-white">
              <img
                loading="lazy"
                src={item.icon}
                alt={item.title}
                className="h-6 w-6"
              />
              <span className="text-16 font-normal">{item.desc}</span>
            </div>
          </div>
        ))}
      </div>{" "}
    </>
  );
}

export default Card;

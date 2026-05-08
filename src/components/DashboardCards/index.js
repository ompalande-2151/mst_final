import React, { useEffect, useState } from "react";
import { reactIcons } from "../../utils/icons";
import InfoModal from "../modals/InfoModal";
import Loader from "../loaders/Loader";

const DashboardCards = ({ data, type, isLoading }) => {
  // distributor, sub_franchise , franchise
  const [ref, setRef] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setRef(false);
    }, 1000);
  }, []);
  const [openInfo, setOpenInfo] = useState(false);
  function formatNumber(value) {
    if (value == null || isNaN(value)) return "-"; // safety check
    const num = Number(value);
    return num % 1 === 0 ? num.toString() : num.toFixed(2);
  }
  const cardData =
    type == "distributor"
      ? [
          {
            title: "Target Amount",
            amount: isLoading
              ? "0"
              : (data && formatNumber(data?.requiredCollection)) + " INR" ||
                "0",
            tooltip: false,
          },
          {
            title: "Achieved Amount",
            amount: isLoading
              ? "0"
              : (data && formatNumber(data?.totalCollection)) + " INR" || "0",
            tooltip: false,
          },
          {
            title: "Remaining Amount",
            amount: isLoading
              ? "0"
              : (data && data?.totalCollection > data?.requiredCollection
                  ? "0"
                  : formatNumber(
                      data?.requiredCollection - data?.totalCollection,
                    )) + " INR" || "0",
            tooltip: false,
          },
          {
            title: "Purchased User Count",
            amount: isLoading ? "0" : data?.totalPurchaseUserCount || "0",
            tooltip: true,
          },
        ]
      : type == "sub_franchise"
        ? [
            {
              title: "Target Amount",
              amount:
                isLoading && ref
                  ? "0"
                  : (data && formatNumber(data?.requiredCollection)) + " INR" ||
                    "0",
              tooltip: false,
            },
            {
              title: "Achieved Amount",
              amount:
                isLoading && ref
                  ? "0"
                  : (data && formatNumber(data?.totalCollection)) + " INR" ||
                    "0",
              tooltip: false,
            },
            {
              title: "Remaining Amount",
              amount:
                isLoading && ref
                  ? "0"
                  : (data && data?.totalCollection > data?.requiredCollection
                      ? "0"
                      : formatNumber(
                          data?.requiredCollection - data?.totalCollection,
                        )) + " INR" || "0",
              tooltip: false,
            },
            {
              title: "Spartans Count",
              amount:
                isLoading && ref
                  ? "0"
                  : data?.eligibleTeamWithDistributorInDownline +
                      " / " +
                      data?.requiredTeams || "0",
              tooltip: true,
            },
          ]
        : type == "franchise"
          ? [
              {
                title: "Target Amount",
                amount:
                  isLoading && ref
                    ? "0"
                    : (data && formatNumber(data?.requiredCollection)) +
                        " INR" || "0",
                tooltip: false,
              },
              {
                title: "Achieved Amount",
                amount:
                  isLoading && ref
                    ? "0"
                    : (data && formatNumber(data?.totalCollection)) + " INR" ||
                      "0",
                tooltip: false,
              },
              {
                title: "Remaining Amount",
                amount:
                  isLoading && ref
                    ? "0"
                    : (data && data?.totalCollection > data?.requiredCollection
                        ? "0"
                        : formatNumber(
                            data?.requiredCollection - data?.totalCollection,
                          )) + " INR" || "0",
                tooltip: false,
              },
              {
                title: "Spiders Count",
                amount:
                  isLoading && ref
                    ? "0"
                    : data?.eligibleTeamWithSubFranchiseInDownline +
                        "/" +
                        data?.requiredTeams || "0",
                tooltip: true,
              },
            ]
          : type == "club_one"
            ? [
                {
                  title: "Target Amount",
                  amount:
                    isLoading && ref
                      ? "0"
                      : (data && formatNumber(data?.requiredCollection)) +
                          " INR" || "0",
                  tooltip: false,
                },
                {
                  title: "Achieved Amount",
                  amount:
                    isLoading && ref
                      ? "0"
                      : (data && formatNumber(data?.totalCollection)) +
                          " INR" || "0",
                  tooltip: false,
                },
                {
                  title: "Remaining Amount",
                  amount:
                    isLoading && ref
                      ? "0"
                      : (data &&
                        data?.totalCollection > data?.requiredCollection
                          ? "0"
                          : formatNumber(
                              data?.requiredCollection - data?.totalCollection,
                            )) + " INR" || "0",
                  tooltip: false,
                },
                {
                  title: "Avengers Count",
                  amount:
                    isLoading && ref
                      ? "0"
                      : data?.qualifiedLegs + "/" + data?.requiredLegs || "0",
                  tooltip: false,
                },
              ]
            : type == "club_two"
              ? [
                  {
                    title: "Target Amount",
                    amount:
                      isLoading && ref
                        ? "0"
                        : (data && formatNumber(data?.requiredCollection)) +
                            " INR" || "0",
                    tooltip: false,
                  },
                  {
                    title: "Achieved Amount",
                    amount:
                      isLoading && ref
                        ? "0"
                        : (data && formatNumber(data?.totalCollection)) +
                            " INR" || "0",
                    tooltip: false,
                  },
                  {
                    title: "Remaining Amount",
                    amount:
                      isLoading && ref
                        ? "0"
                        : (data &&
                          data?.totalCollection > data?.requiredCollection
                            ? "0"
                            : formatNumber(
                                data?.requiredCollection -
                                  data?.totalCollection,
                              )) + " INR" || "0",
                    tooltip: false,
                  },
                  {
                    title: "Warriors Club Count",
                    amount:
                      isLoading && ref
                        ? "0"
                        : data?.qualifiedClubOneLegs +
                            "/" +
                            data?.requiredLegs || "0",
                    tooltip: false,
                  },
                ]
              : type == "club_three"
                ? [
                    {
                      title: "Target Amount",
                      amount:
                        isLoading && ref
                          ? "0"
                          : (data && formatNumber(data?.requiredCollection)) +
                              " INR" || "0",
                      tooltip: false,
                    },
                    {
                      title: "Achieved Amount",
                      amount:
                        isLoading && ref
                          ? "0"
                          : (data && formatNumber(data?.totalCollection)) +
                              " INR" || "0",
                      tooltip: false,
                    },
                    {
                      title: "Remaining Amount",
                      amount:
                        isLoading && ref
                          ? "0"
                          : (data &&
                            data?.totalCollection > data?.requiredCollection
                              ? "0"
                              : formatNumber(
                                  data?.requiredCollection -
                                    data?.totalCollection,
                                )) + " INR" || "0",
                      tooltip: false,
                    },
                    {
                      title: "Legend Count",
                      amount:
                        isLoading && ref
                          ? "0"
                          : data?.qualifiedClubTwoLegs +
                              "/" +
                              data?.requiredLegs || "0",
                      tooltip: false,
                    },
                  ]
                : [];

  const toolTipTitle = (
    <>
      {type == "distributor"
        ? "✓ Ensure that you maintains a minimum of 20 active fraction buyers to achieve the rank along with the target sales amount."
        : type == "sub_franchise"
          ? "✓ Spartans must be from two different teams."
          : "✓ Spiders must be from two different teams."}
    </>
  );

  return (
    <>
      <div className="grid grid-cols-1  md:grid-cols-1 lg:grid-cols-2 gap-6 mt-4 mb-4">
        {cardData &&
          cardData?.map((item, index) => {
            return (
              <div
                key={index}
                className={
                  "max-w-full overflow-hidden  bg-gradient-2 shadow-lg py-4 px-8 rounded-[20px] cursor-pointer hover:border-b-4 hover:border-b-red-600 transition transform hover:-translate-y-1"
                }
              >
                <div className="py-2 justify-between">
                  <div className="font-bold text-18 lg:text-2xl text-white mb-2 text-left flex items-center justify-between">
                    {item.title}
                  </div>
                  {item.tooltip && (
                    <div
                      onClick={() => setOpenInfo(true)}
                      className="cursor-pointer hidden lg:block absolute top-[10px] right-[10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
                    >
                      {reactIcons?.info}
                    </div>
                  )}
                </div>
                <div className="flex justify-end">
                  <p className="break-all font-semibold text-26 lg:text-[30px] text-white flex items-center gap-2">
                    {isLoading ? <Loader /> : item.amount}
                  </p>
                </div>
              </div>
            );
          })}
      </div>
      <InfoModal open={openInfo} setOpen={setOpenInfo} message={toolTipTitle} />
    </>
  );
};
export default DashboardCards;

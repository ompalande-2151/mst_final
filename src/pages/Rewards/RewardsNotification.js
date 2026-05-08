import React, { useEffect, useState } from "react";
import { getAuthReq } from "../../utils/apiHandlers";
import Spinner from "../../components/loaders/Spinner";
import { reactIcons } from "../../utils/icons";
import { Drawer } from "@mui/material";
import { useSelector } from "react-redux";

const RewardsNotification = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const { userData } = useSelector((state) => state?.user || {});

  const [listData, setListData] = useState({
    count: 0,
    data: []
  });
  const handleClose = () => {
    setIsDrawerOpen(false);
  };
  useEffect(() => {
    const getRewards = async () => {
      const res = await getAuthReq(
        `/activity/user-activities-reward-logs?userId=${userData?.id}`
      );
      const { status, data } = res;
      if (status) {
        setListData({ count: Number(data.count), data: data.data });
      }
      setIsLoading(false);
    };
    if (userData?.id) {
      getRewards();
    }
  }, [userData?.id]);

  const hanldeToggle = () => {
    setIsDrawerOpen(true);
  };

  return (
    <>
      <button
        onClick={hanldeToggle}
        className="w-8 h-8 flex-center text-white bg-common rounded-full text-3xl absolute right-3 top-3 p-1 flex items-center justify-center text-20 md:hidden"
      >
        {reactIcons.notification}
      </button>
      <div className="text-white fixed top-0 right-0 bottom-0 w-0 md:w-[280px] border-l border-white h-[100%]">
        {isLoading && <Spinner />}
        <div className="flex items-center gap-2 border-b border-white m-2 pb-2">
          <img
            loading="lazy"
            src="/images/reward/notification.png"
            alt="reward"
            className="w-[26px] h-[26px]"
          />
          <h3 className="text-[18px] text-white font-normal">Reward Updates</h3>
        </div>
        <ul className="h-[calc(100%-45px)] overflow-auto pt-5 backdrop-blur-sm bg-black/30 p-2">
          {listData?.data?.map((item, index) => {
            const narration = item.is_referrer_bonus
              ? `You got ${item.airDrop} MSTC airdrop on the successful KYC verification referral.`
              : `You got ${item.airDrop} MSTC airdrop on the successful KYC verification`;
            return (
              <li
                key={index}
                className="flex gap-2 items-center py-2 px-1 cursor-pointer hover:bg-slate-500"
              >
                <img
                  loading="lazy"
                  src="/images/reward/reward.png"
                  alt=""
                  className="border border-white p-2 rounded-full w-10 h-10"
                />
                <p className="text-12 leading-[20px] text-white">{narration}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <Drawer
        anchor="right"
        PaperProps={{
          style: {
            border: "1px solid black",
            zIndex: 999999,
            overflow: "hidden",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            width: 270
          }
        }}
        open={isDrawerOpen}
        onClose={handleClose}
        className=""
      >
        {isLoading && <Spinner />}
        <div className="flex items-center gap-2 border-b border-white m-2 pb-2">
          <img
            loading="lazy"
            src="/images/reward/notification.png"
            alt="reward"
            className="w-[26px] h-[26px]"
          />
          <h3 className="text-[18px] text-white font-normal">Reward Updates</h3>
        </div>
        <ul className="h-[calc(100%-45px)] overflow-auto pt-5 backdrop-blur-sm bg-black/30 p-2">
          {listData?.data?.map((item, index) => {
            const narration = item.is_referrer_bonus
              ? `You got ${item.airDrop} MSTC airdrop on the successful KYC verification referral.`
              : `You got ${item.airDrop} MSTC airdrop on the successful KYC verification`;
            return (
              <li
                key={index}
                className="flex gap-2 items-center py-2 px-1 cursor-pointer hover:bg-slate-500"
              >
                <img
                  loading="lazy"
                  src="/images/reward/reward.png"
                  alt=""
                  className="border border-white p-2 rounded-full w-10 h-10"
                />
                <p className="text-12 leading-[20px] text-white">{narration}</p>
              </li>
            );
          })}
        </ul>
      </Drawer>
    </>
  );
};

export default RewardsNotification;

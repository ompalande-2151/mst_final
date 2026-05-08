import React, { useEffect, useState } from "react";
import { getAuthReq } from "../../utils/apiHandlers";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { Tooltip, tooltipClasses } from "@mui/material";
import { toast } from "react-toastify";
import { fetchUserData } from "../../redux/Slice/User/user";
import { useDispatch, useSelector } from "react-redux";
import { reactIcons } from "../../utils/icons";
import { styled } from "@mui/material/styles";
import InfoModal from "../../components/modals/InfoModal";

const CustomTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    color: "white", // Tooltip text color
    background: "#0F0F0F",
    fontSize: "18px",
    padding: "16px"
  }
});
const CustomTooltip1 = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    color: "white",
    background:
      "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
    fontSize: "16px",
    padding: "16px"
  }
});
const FranchiseCard = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state?.user || {});
  const [referredCount, setReferredCount] = useState(0);
  const [openInfo, setOpenInfo] = useState(false);
  const [incomeData, setIncomeData] = useState({});
  const getFranchiseIncomeData = async () => {
    const res = await getAuthReq("/users/me/profit-from-downline");
    const { status, data } = res;
    if (status) {
      setIncomeData(data);
    }
  };
  useEffect(() => {
    getFranchiseIncomeData();
  }, []);

  const getReferredcount = async () => {
    try {
      const res = await getAuthReq(`/users/me/referred-user-count?level=1`);
      const { status, data } = res;
      if (status) {
        setReferredCount(data);
      }
    } catch (err) {
      console.log("Error:", err);
    }
  };
  useEffect(() => {
    getReferredcount();
  }, []);

  const link = `${process.env.REACT_APP_REFERRAL_LINK}/${
    userData && userData?.meta?.referralCode
  }`;
  const handleCopyLink = () => {
    toast.success("Copied Successfully");
  };
  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);

  const toolTipTitle =
    "Referral purchase commission will be reflected within 24 hours";
  return (
    <div
      className={`grid grid-cols-1 ${
        userData?.meta?.referredAs === "Franchise"
          ? "md:grid-cols-4 lg:grid-cols-4"
          : "md:grid-cols-3 lg:grid-cols-3"
      } gap-4 mt-3 mb-5`}
    >
      {userData?.meta?.referredAs === "Franchise" && (
        <div className="w-full max-w-full text-center rounded overflow-auto shadow-lg bg-gradient-1 p-4">
          <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
            Referred Link
          </div>
          <div className="flex items-center justify-center mt-2">
            <CopyToClipboard text={link} onCopy={handleCopyLink}>
              <CustomTooltip title={link}>
                <span className="border border-gray-300 rounded-md p-2 gap-2 cursor-pointer flex items-center text-white">
                  {link.slice(0, 15) + "..." + link.slice(15, 25)}
                  {reactIcons.copy}
                </span>
              </CustomTooltip>
            </CopyToClipboard>
          </div>
        </div>
      )}

      <div className="w-full max-w-full rounded overflow-hidden shadow-lg bg-gradient-1 p-4 text-center">
        <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
          Total Income
        </div>
        <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5">
          {Number(incomeData?.netTotalDownlineProfit || 0) === 0
            ? "0"
            : Number(incomeData?.netTotalDownlineProfit)
                ?.toFixed(2)
                ?.toLocaleString()}{" "}
          INR
        </p>
      </div>

      <div className="w-full max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
        <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
          Direct Income
        </div>
        <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5">
          {Number(incomeData?.netDirectReferralProfit || 0) === 0
            ? "0"
            : Number(incomeData?.netDirectReferralProfit)
                ?.toFixed(2)
                ?.toLocaleString()}{" "}
          INR
        </p>
      </div>

      <div className="w-full relative max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
        <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
          Rank Income
        </div>
        <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5">
          {/* {(incomeData &&
            Number(incomeData?.profitFromTree).toFixed(2).toLocaleString()) ||
            '0'} */}
          {Number(incomeData?.netProfitFromTree || 0) === 0
            ? "0"
            : Number(incomeData?.netProfitFromTree)
                ?.toFixed(2)
                ?.toLocaleString()}{" "}
          INR
        </p>
        <CustomTooltip1 title={toolTipTitle}>
          <div className="cursor-pointer hidden lg:block absolute top-[10px] right-[10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2">
            {reactIcons.info}
          </div>
        </CustomTooltip1>
        <div
          onClick={() => setOpenInfo(true)}
          className="cursor-pointer lg:hidden block absolute top-[10px] right-[10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
        >
          {reactIcons.info}
        </div>
      </div>
      <div className="w-full max-w-full text-center rounded overflow-hidden shadow-lg bg-gradient-1 p-4">
        <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
          Direct Referred Joining
        </div>
        <p className="text-white font-semibold text-[20px] lg:text-[28px] mt-5">
          {(referredCount && referredCount) || 0}
        </p>
      </div>
      {
        <InfoModal
          open={openInfo}
          setOpen={setOpenInfo}
          message={toolTipTitle}
        />
      }
    </div>
  );
};
export default FranchiseCard;

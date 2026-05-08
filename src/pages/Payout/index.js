import React, { useCallback, useEffect, useState } from "react";
import { getAuthReq, postAuthReq } from "../../utils/apiHandlers";
import PayoutCards from "./PayoutCards";
import { useSelector } from "react-redux";
import WithdrawRequests from "./WithdrawRequests";
import AddAccountModal from "../../components/modals/AddAccountModal";
import Spinner from "../../components/loaders/Spinner";
import WithdrawAmount from "../../components/modals/WithdrawAmount";
import WithdrawalStatus from "./WithdrawalStatus";
import axios from "axios";

const Payout = () => {
  const [bankData, setBankData] = useState([]);
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { userData } = useSelector((state) => state?.user || {});
  const [isLoading, setIsLoading] = useState(false);
  const [withdrawal, setWithdrawal] = useState(true);
  const [triggerApi, setTriggerApi] = useState(false);
  const [reftech, setReftech] = useState(false);
  const getAllAccounts = async () => {
    try {
      setIsLoading(true);
      const res = await getAuthReq(
        `/payout/get-fund-account?userId=${userData?.id}`
      );
      const { status, data } = res;
      if (status && data?.data?.length <= 0) {
        await setReftech(false);
      } else {
        setBankData(data?.data.filter((item) => item.type !== "Cash") || []);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
      setReftech(false);
    }
  };

  useEffect(() => {
    if (userData?.id) {
      getAllAccounts();
    }
  }, [reftech, userData?.id]);

  return (
    <>
      {isLoading && <Spinner />}
      <div className="flex items-center justify-between mb-4 md:mb-10">
        <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
          Banking & Withdrawals
        </h4>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            type="button"
            className="gradient-background text-white py-1.5 md:py-2.5 px-2 md:px-6 rounded-lg flex items-center justify-center gap-2 border relative text-10 md:text-12 font-normal whitespace-nowrap"
          >
            Add Account
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="gradient-background text-white py-1 hidden md:py-2.5 px-2 md:px-6 rounded-lg  items-center justify-center gap-2 border relative text-10 md:text-12 font-normal whitespace-nowrap"
          >
            Withdraw
          </button>
        </div>
      </div>
      <PayoutCards userData={userData} />
      <div className="flex items-center gap-2 justify-end w-full mt-10">
        <button
          type="button"
          onClick={() => setWithdrawal(true)}
          className={`text-white py-1.5 md:py-2.5  flex px-2 md:px-6 rounded-lg  items-center justify-center gap-2 border relative text-10 md:text-12 font-normal whitespace-nowrap ${
            withdrawal ? "gradient-background" : ""
          }`}
        >
          Withdraw Request
        </button>
        <button
          type="button"
          onClick={() => setWithdrawal(false)}
          className={`text-white py-1.5 md:py-2.5 px-2 md:px-6 rounded-lg flex items-center justify-center gap-2 border relative text-10 md:text-12 font-normal whitespace-nowrap ${
            !withdrawal ? "gradient-background" : ""
          }`}
        >
          Withdrawal History
        </button>
      </div>
      {!withdrawal ? (
        <WithdrawalStatus triggerApi={triggerApi} />
      ) : (
        <WithdrawRequests triggerApi={triggerApi} />
      )}

      {open && (
        <AddAccountModal
          setOpen={setOpen}
          open={open}
          userData={userData}
          bankData={bankData}
          hanldeRefresh={() => setReftech(true)}
        />
      )}
      {isOpen && (
        <WithdrawAmount
          setOpen={setIsOpen}
          open={isOpen}
          bankData={bankData}
          hanldeRefresh={() => setTriggerApi((prev) => !prev)}
        />
      )}
    </>
  );
};

export default Payout;

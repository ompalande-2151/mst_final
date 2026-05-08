/* eslint-disable react-hooks/exhaustive-deps */
import { AddAccount, AddUpi, BackHeading, Loading } from "@/components";
import { useSession } from "@/utils/actionContext";
import { deleteReq, getReq, patchReq } from "@/utils/apiHandlers";
import { reactIcons } from "@/utils/icons";
import { activity } from "@/utils/trackActivity";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useMediaQuery } from "react-responsive";

const BankDetails = () => {
  const isSmallDevice = useMediaQuery({ query: "(max-width: 640px)" });
  const [addAccount, setAddAccount] = useState(false);
  const [addUpi, setAddUpi] = useState(false);
  const [reftech, setReftech] = useState(false);
  const [bankData, setBankData] = useState({});
  const [upiData, setUpiData] = useState({});
  const [singleAccountData, setSingleAccountData] = useState({});
  const [singleUpiData, setSingleUpiData] = useState({});
  const [type, setType] = useState("add");
  const [isLoading, setIsLoading] = useState(false);
  const { createActivitTrackSession } = useSession();
  const [loading, setLoading] = useState(false);

  const [tabber, setTabber] = useState(1);
  const handleTabber = (id) => {
    setTabber(id);
  };
  useEffect(() => {
    getBankData();
    getUpiData();
  }, [reftech]);

  const getBankData = async () => {
    setIsLoading(true);
    const res = await getReq("/account/users/me");
    const { data, status, error } = res;
    if (status) {
      setBankData(data);
      setIsLoading(false);
    } else if (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const getUpiData = async () => {
    setIsLoading(true);

    const res = await getReq("/upi/users/me");
    const { data, status, error } = res;
    if (status) {
      setUpiData(data);
      setIsLoading(false);
    } else if (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const editBankData = (data) => {
    setAddAccount(true);
    setSingleAccountData(data);
    setType("edit");
  };

  const editUpiData = (data) => {
    setAddUpi(true);
    setSingleUpiData(data);
    setType("edit");
  };

  const deleteBankData = async (id) => {
    setIsLoading(true);
    toast.dismiss();
    const res = await deleteReq(`/account/${id}`);
    const { status, error } = res;
    if (status) {
      setTimeout(() => {
        getBankData();
      }, 1000);
      toast.success("Account deleted succesfully");
      setReftech(true);
    } else if (error) {
      console.log(error);
    }
    setIsLoading(false);
  };

  const deleteUpiData = async (id) => {
    setIsLoading(true);

    toast.dismiss();
    const res = await deleteReq(`/upi/${id}`);
    const { status, error } = res;
    if (status) {
      setTimeout(() => {
        getUpiData();
      }, 1000);
      toast.dismiss();
      toast.success("Upi deleted succesfully");
      setReftech(true);
    } else if (error) {
      console.log(error);
    }
    setIsLoading(false);
  };

  const accountActiveBankData = async (id) => {
    setLoading(true);
    const res = await patchReq(`/account/status/${id}`);
    const { status, error } = res;
    if (status) {
      setTimeout(() => {
        getBankData();
      }, 1000);
      toast.dismiss();
      toast.success("Account active succesfully");
      setReftech(true);
    } else if (error) {
      console.log(error);
    }
    setLoading(false);
  };

  const upiActiveBank = async (id) => {
    const res = await patchReq(`/upi/status/${id}`);
    const { status, error } = res;
    if (status) {
      setTimeout(() => {
        getUpiData();
      }, 1000);
      toast.success("Upi active succesfully");
      setReftech(true);
    } else if (error) {
      console.log(error);
    }
  };
  return (
    <>
      {isLoading && (
        <div className="w-full ">
          <Loading />
        </div>
      )}
      {isSmallDevice && <BackHeading heading="Bank Details" />}

      <div className="py-10 md:pl-10 pl-3">
        {!isSmallDevice && (
          <h1 className="4 border-b border-[#D4AC54] pb-4 ">Bank Details</h1>
        )}

        <div className=" mb-[20px] mt-5 max-w-[300px] border-2 px-2 py-1 rounded-[12px] border-[#D4AC54]  text-white font-normal text-18  flex items-center justify-between bg-[#1A1A1A]">
          <button
            onClick={() => {
              handleTabber(1);
              createActivitTrackSession(activity?.accountTab);
            }}
            className={`${
              tabber === 1 && " text-black gradient-bg-2"
            } rounded-[10px] px-7 py-1 active`}
          >
            ACCOUNT
          </button>
          <button
            onClick={() => {
              handleTabber(2);
              createActivitTrackSession(activity?.upiTab);
            }}
            className={`${
              tabber === 2 && " text-black gradient-bg-2"
            } rounded-[10px] px-12 py-1 active`}
          >
            UPI
          </button>
        </div>

        {tabber === 1 && (
          <>
            {" "}
            {!addAccount ? (
              <div className="pb-5 pt-1 md:pr-5 pr-3">
                <button
                  onClick={() => {
                    setAddAccount(true);
                    createActivitTrackSession(activity?.addUserAccount);
                  }}
                  className="btn-filled-2 mb-5"
                >
                  {reactIcons.wallet} Add Account
                </button>

                {bankData.length > 0 ? (
                  <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
                    {bankData.map((item, index) => {
                      return (
                        <>
                          <div
                            key={index}
                            className="border border-[#D4AC54] rounded"
                          >
                            <div className="flex items-center justify-between mt-4">
                              <div className="btn-filled-2 mb-3 text-white rounded-l-none">
                                {item?.is_active ? "Active" : "Not Active"}
                              </div>{" "}
                              <div className="flex items-center justify-end gap-4 pr-4">
                                {item?.is_active ? (
                                  <button
                                    disabled={item?.is_active || loading}
                                    onClick={() =>
                                      accountActiveBankData(item?.id)
                                    }
                                    className="border border-[#D4AC54] rounded bg-[#f52c2c] text-white text-20 p-2"
                                  >
                                    {reactIcons.checkMark}
                                  </button>
                                ) : (
                                  <button
                                    disabled={loading}
                                    onClick={() =>
                                      accountActiveBankData(item?.id)
                                    }
                                    className="border border-[#D4AC54] rounded bg-[#f52c2c]  text-[#f52c2c] text-20 p-2"
                                  >
                                    {reactIcons.checkMark}
                                  </button>
                                )}
                                <button
                                  onClick={() => editBankData(item)}
                                  className="border border-[#D4AC54] rounded bg-[#505050] text-white text-20 p-2"
                                >
                                  {reactIcons.edit}
                                </button>
                                <button
                                  disabled={isLoading}
                                  onClick={() => deleteBankData(item?.id)}
                                  className="border border-[#D4AC54] rounded bg-[#505050] text-white text-20 p-2"
                                >
                                  {reactIcons.delete}
                                </button>
                              </div>
                            </div>
                            <div className="px-3 ">
                              <h2 className="text-[#82CFFF] my-4 font-inter font-semibold text-22 break-all">
                                {item?.holder_name || ""}
                              </h2>
                              <div className="flex gap-2 mt-2 mb-3">
                                <div>{reactIcons.wallet}</div>
                                <div className="font-inter font-semibold text-16 ">
                                  <p>{item?.bank_name || ""}</p>
                                  <p>{item?.account_number || ""}</p>
                                  <p>{item?.ifsc || ""}</p>
                                  <p>{item?.bank_code || ""}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      );
                    })}{" "}
                  </div>
                ) : (
                  <div className="border border-[#D4AC54]  rounded text-center p-3 w-full">
                    No bank details added till now
                  </div>
                )}
              </div>
            ) : (
              <>
                <div className="mb-2">
                  <button
                    onClick={() => setAddAccount(false)}
                    className="text-white flex gap-3 px-5 rounded-full "
                  >
                    {reactIcons.left}{" "}
                    {type === "add" ? "Add Bank Account" : "Edit Bank Account"}
                  </button>
                </div>
                {addAccount && (
                  <AddAccount
                    singleAccountData={singleAccountData}
                    type={type}
                    updater={() => {
                      setAddAccount(false);
                      setReftech(true);
                    }}
                  />
                )}{" "}
              </>
            )}{" "}
          </>
        )}

        {tabber === 2 && (
          <>
            {" "}
            {!addUpi ? (
              <div className="pb-5 pt-1 md:pr-5 pr-3">
                <button
                  onClick={() => {
                    setAddUpi(true);
                    createActivitTrackSession(activity?.addUserUpi);
                  }}
                  className="btn-filled-2 mb-5"
                >
                  {reactIcons.wallet} Add UPI
                </button>

                {upiData.length > 0 ? (
                  <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
                    {upiData.map((item, index) => {
                      return (
                        <>
                          <div
                            key={index}
                            className="border border-[#D4AC54] rounded"
                          >
                            <div className="flex items-center justify-between mt-4">
                              <div className="btn-filled-2 mb-3 text-white rounded-l-none">
                                {item?.is_active ? "Active" : "Not Active"}
                              </div>{" "}
                              <div className="flex items-center justify-end gap-4 pr-4">
                                {item?.is_active ? (
                                  <button
                                    onClick={() => upiActiveBank(item?.id)}
                                    className="border border-[#D4AC54] rounded bg-[#f52c2c] text-white text-20 p-2"
                                  >
                                    {reactIcons.checkMark}
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => upiActiveBank(item?.id)}
                                    className="border border-[#D4AC54] rounded bg-[#f52c2c]  text-[#f52c2c] text-20 p-2"
                                  >
                                    {reactIcons.checkMark}
                                  </button>
                                )}
                                <button
                                  onClick={() => editUpiData(item)}
                                  className="border border-[#D4AC54] rounded bg-[#505050] text-white text-20 p-2"
                                >
                                  {reactIcons.edit}
                                </button>
                                <button
                                  disabled={isLoading}
                                  onClick={() => deleteUpiData(item?.id)}
                                  className="border border-[#D4AC54] rounded bg-[#505050] text-white text-20 p-2"
                                >
                                  {reactIcons.delete}
                                </button>
                              </div>
                            </div>
                            <div className="px-3 ">
                              <h2 className="text-[#82CFFF] my-4 font-inter font-semibold text-22 break-all">
                                {item?.holder_name || ""}
                              </h2>
                              <div className="flex gap-2 mt-2 mb-3">
                                <div>{reactIcons.wallet}</div>
                                <div className="font-inter font-semibold text-16 ">
                                  <p>{item?.upi || ""}</p>
                                  <p>{item?.mobile || ""}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      );
                    })}{" "}
                  </div>
                ) : (
                  <div className="border border-[#D4AC54]  rounded text-center p-3 w-full">
                    No UPI details added till now
                  </div>
                )}
              </div>
            ) : (
              <>
                <div className="mb-2">
                  <button
                    onClick={() => setAddUpi(false)}
                    className="text-white flex gap-3 px-5 rounded-full "
                  >
                    {reactIcons.left} {type === "add" ? "Add UPI" : "Edit UPI"}
                  </button>
                </div>
                {addUpi && (
                  <AddUpi
                    singleUpiData={singleUpiData}
                    type={type}
                    updater={() => {
                      setAddUpi(false);
                      setReftech(true);
                    }}
                  />
                )}
              </>
            )}{" "}
          </>
        )}
      </div>
    </>
  );
};

export default BankDetails;

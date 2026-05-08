import React, { useState } from "react";
import { useSelector } from "react-redux";
import WalletAddUpdate from "./WalletAddUpdate";
import WalletAddressLogs from "./WalletAddressLogs";
import EmailUpdate from "./EmailUpdate";
import EmailLogs from "./EmailLogs";
import NameUpdate from "./NameUpdate";
import NameLogs from "./NameLogs";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

const UserProfile = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState(false);
  const [emailLogs, setEmailLogs] = useState(false);
  const [nameLogs, setNameLogs] = useState(false);
  const { userData } = useSelector((state) => state?.user || {});

  const handleAddressLogs = async () => {
    setEmailLogs(false);
    setLogs(true);
  };

  const handleEmailLogs = async () => {
    setLogs(false);
    setEmailLogs(true);
  };

  const handleNameLogs = async () => {
    setLogs(false);
    setNameLogs(true);
  };

  const handleAddressLog = async () => {
    setLogs(false);
  };

  const handleEmailLog = async () => {
    setEmailLogs(false);
  };

  const handleNameLog = async () => {
    setNameLogs(false);
  };

  return (
    <>
      <div
        className={
          logs ? "hidden" : emailLogs ? "hidden" : nameLogs ? "hidden" : ""
        }
      >
        <div className="flex items-center gap-3 mb-4 md:mb-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1A1A1A] hover:bg-[#2A2A2A] transition duration-200"
          >
            <IoArrowBack className="text-white w-5 h-5" />
          </button>

          <h4 className="text-white text-16 md:text-[24px] lg:text-[24px] font-semibold">
            Profile
          </h4>
        </div>

        <div className="flex justify-center items-start lg:items-center h-[100%] mt-8">
          <div className="w-full max-w-[670px] mx-auto relative z-[9999]">
            {!userData?.email && (
              <div className="text-15 lg:text-17 text-red-600 text-center leading-5 mt-2">
                Note: To continue with your portal access, please add your valid
                email address.
              </div>
            )}
            <form className="">
              <div className="w-full gap-6 mt-4 ">
                <div className="text-white px-3">
                  {/* <div className="flex items-center flex-col md:flex-row gap-2"> */}
                  <div className="input_field mt-3 md:mt-2 lg:mt-3 w-full">
                    <label className="mb-2 block text-10 md:text-14">
                      Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="First Name"
                        value={userData && userData?.firstname}
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                      {/* {userData?.nameCount !== 1 && (
                          <NameUpdate
                            userData={userData}
                            handleNameLogs={handleNameLogs}
                            openView={false}
                          />
                        )} */}
                    </div>
                  </div>
                  <div className="input_field hidden mt-3 md:mt-2 lg:mt-3 w-full">
                    <label className="mb-2 block text-10 md:text-14">
                      Last Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Last Name"
                        value={userData && userData?.lastname}
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                      {userData?.nameCount !== 1 && (
                        <NameUpdate
                          userData={userData}
                          handleNameLogs={handleNameLogs}
                          openView={false}
                        />
                      )}
                    </div>
                  </div>
                  {/* </div> */}
                  <div className="flex justify-end">
                    <NameUpdate
                      userData={userData}
                      handleNameLogs={handleNameLogs}
                      openView={true}
                    />
                  </div>
                  <div className="input_field mt-3 md:mt-2 lg:mt-3 w-full">
                    <label className="mb-2 block text-10 md:text-14">
                      Email
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Email"
                        value={userData && userData?.email}
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                      {/* {userData?.emailCount !== 2 && ( */}
                      <EmailUpdate
                        handleEmailLogs={handleEmailLogs}
                        emailUpdateCount={userData?.emailCount}
                      />
                      {/* )} */}
                    </div>
                  </div>
                  <div className="flex items-center flex-col md:flex-row gap-2">
                    <div className="input_field mt-3 md:mt-2 lg:mt-3 w-full">
                      <label className="mb-2 block text-10 md:text-14">
                        Mobile
                      </label>
                      <input
                        type="text"
                        placeholder="Email"
                        value={userData && userData?.mobile}
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3 w-full">
                      <label className="mb-2 block text-10 md:text-14">
                        City
                      </label>
                      <input
                        type="text"
                        placeholder="City"
                        value={userData && userData?.meta?.city}
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                    </div>
                  </div>
                  <div className="flex items-center flex-col md:flex-row gap-2">
                    <div className="input_field mt-3 md:mt-2 lg:mt-3  w-full">
                      <label className="mb-2 block text-10 md:text-14">
                        State
                      </label>
                      <input
                        type="text"
                        placeholder="State"
                        value={userData && userData?.meta?.state}
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                    </div>
                    <div className="input_field mt-3 md:mt-2 lg:mt-3 w-full">
                      <label className="mb-2 block text-10 md:text-14">
                        Country
                      </label>
                      <input
                        type="text"
                        placeholder="Country"
                        value={userData && userData?.country}
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="input_field mt-3 md:mt-2 lg:mt-3">
                    <label className="mb-2 block text-10 md:text-14">
                      Address 1
                    </label>
                    <input
                      type="text"
                      placeholder="Address 1"
                      value={userData && userData?.meta?.address_line_1}
                      className={"bg-[#0F0F0F] border text-14"}
                      disabled
                    />
                  </div>
                  <div className="input_field mt-3 md:mt-2 lg:mt-3">
                    <label className="mb-2 block text-10 md:text-14">
                      Address 2
                    </label>
                    <input
                      type="text"
                      placeholder="Address 2"
                      value={userData && userData?.meta?.address_line_2}
                      className={"bg-[#0F0F0F] border text-14"}
                      disabled
                    />
                  </div>
                  <div className="input_field mt-3 md:mt-2 lg:mt-3">
                    <label className="mb-2 block text-10 md:text-14">
                      Wallet Address
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Wallet Address is not Available"
                        value={
                          (userData && userData?.meta?.walletAddress) || ""
                        }
                        className={"bg-[#0F0F0F] border text-14"}
                        disabled
                      />
                      <WalletAddUpdate handleAddressLogs={handleAddressLogs} />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {logs ? <WalletAddressLogs handleAddressLogs={handleAddressLog} /> : ""}
      {emailLogs ? <EmailLogs handleEmailLogs={handleEmailLog} /> : ""}
      {nameLogs ? <NameLogs handleNameLog={handleNameLog} /> : ""}
    </>
  );
};
export default UserProfile;

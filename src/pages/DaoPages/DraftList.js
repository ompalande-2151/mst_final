import { toast } from "react-toastify";
import { reactIcons } from "../../utils/icons";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Spinner from "../../components/loaders/Spinner";
import { daoDeleteReq, daoGetReq } from "../../utils/apiHandlers";

const DraftList = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [draftList, setDraftList] = useState([]);
  const daoWalletAddress = localStorage.getItem("daoWalletAddress");
  const getAllDrafts = async () => {
    try {
      setIsLoading(true);
      const res = await daoGetReq(
        `/proposal/draft?address=${daoWalletAddress}`
      );
      const { status, data } = res;
      if (status) {
        setDraftList(
          data.data.map((item, index) => {
            return {
              ...item,
              data: JSON.parse(item?.data),
              srNumber: index + 1
            };
          })
        );
      } else {
        console.log(data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAllDrafts();
  }, []);

  const handleDeletDraft = async (id) => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const res = await daoDeleteReq(`/proposal/draft?draftId=${id}`);
      const { status, data } = res;

      if (status) {
        getAllDrafts();
        toast.success("Proposal deleted from drafts");
      } else {
        toast.error(res?.error?.message);
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {" "}
      {isLoading && <Spinner />}
      <div className=" w-full  ">
        <div className="   mx-auto">
          <div className="flex border-b border-red-600 pb-3 justify-between items-center mb-5">
            <div className="flex items-center gap-2 justify-start ">
              <button
                onClick={() => {
                  navigate(-1);
                }}
                className="w-10 h-10 flex-center text-white bg-common rounded-full text-3xl hidden lg:flex"
              >
                {reactIcons.arrowleft}
              </button>{" "}
              <div className="  flex gap-2  text-white  font-semibold  rounded-t-md">
                <span className="text-[32px] mt-1">Drafts</span>{" "}
                <div className="w-8 h-8 text-14 rounded-full bg-white text-black flex justify-center items-center">
                  {draftList.length}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0f0f0f] mt-4 rounded-xl border border-[#9b1c1c]">
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                <div className="grid grid-cols-12 bg-gradient-to-r from-[#950101] to-[#c30000] text-white font-semibold py-3 px-4 rounded-t-xl text-sm">
                  <div className="col-span-2">Sr.No.</div>
                  <div className="col-span-7">Title</div>

                  <div className="col-span-3 text-center">Action</div>
                </div>

                <div className="max-h-[400px] overflow-y-auto">
                  {draftList.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-gray-400 text-sm bg-black rounded-b-xl">
                      <p>No drafts available</p>
                    </div>
                  ) : (
                    draftList.map((item, idx) => (
                      <div
                        key={idx}
                        className={`grid grid-cols-12 ${
                          draftList.length - 1 === idx && "rounded-b-xl"
                        } items-center bg-black text-white text-sm py-4 px-4 border-t border-[#a60101]`}
                      >
                        <div className="col-span-2 space-y-1">
                          <div className="font-medium cursor-pointer">
                            {item.srNumber}
                          </div>
                        </div>
                        <div className="col-span-7 space-y-1">
                          <div className="font-medium cursor-pointer">
                            {item.data?.title}
                          </div>
                        </div>

                        <div className="col-span-3 text-center">
                          <div className="flex justify-center items-center gap-2">
                            <span
                              title="EDIT"
                              onClick={() => {
                                navigate(
                                  `/portal/dao/proposal-form/${item.id}`
                                );
                                localStorage.setItem(
                                  "singleDraft",
                                  JSON.stringify(item)
                                );
                              }}
                              className="text-xs cursor-pointer bg-[#F2ECFC] text-[#5B2B9E] px-2 py-1 border border-[#D8C3F5] rounded-full"
                            >
                              <span className="text-[#5B2B9E] font-semibold">
                                EDIT
                              </span>
                            </span>
                            <span
                              title="DELETE"
                              onClick={() => handleDeletDraft(item.id)}
                              className="text-xs cursor-pointer bg-red-100 text-red-600 px-2 py-1 border border-red-600 rounded-full"
                            >
                              <span className="font-semibold">DELETE</span>
                            </span>
                            <span
                              title="PUBLISH"
                              onClick={() => {
                                navigate(
                                  `/portal/dao/proposal-form/${item.id}`
                                );
                                localStorage.setItem(
                                  "singleDraft",
                                  JSON.stringify(item)
                                );
                              }}
                              className="text-xs cursor-pointer bg-green-100 text-green-600 px-2 py-1 border border-green-700 rounded-full"
                            >
                              <span className="font-semibold">PUBLISH</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DraftList;

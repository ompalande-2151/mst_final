import React, { useEffect, useState } from "react";
import ProposalTable from "../../components/DAO/ProposalTable";
import { useNavigate } from "react-router-dom";
import { reactIcons } from "../../utils/icons";
import { daoGetReq } from "../../utils/apiHandlers";
import Spinner from "../../components/loaders/Spinner";

const ProposalList = () => {
  const navigate = useNavigate();
  const [allProposals, setAllProposals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getProposals = async () => {
    setIsLoading(true);
    const res = await daoGetReq("/proposal/all");
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      const formattedData = data?.data.map((item, index) => {
        return {
          ...item,
          details: JSON.parse(item.description),
          srNumber: index + 1
        };
      });
      setAllProposals(formattedData);
    } else {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProposals();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      window?.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }, 500); // adjust if needed

    return () => clearTimeout(timeout);
  }, []);
  return (
    <>
      {isLoading && <Spinner />}
      <div className=" w-full  ">
        <div className="   mx-auto">
          {/* Tabs and button */}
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
                <span className="text-[32px] mt-1">Onchain</span>{" "}
                {allProposals?.length > 0 && (
                  <div className="w-8 h-8 text-14 rounded-full bg-white text-black flex justify-center items-center">
                    {allProposals?.length}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => navigate("/portal/dao/proposal-draft-list")}
                className="border border-red-600  button-gradient-bg  text-white text-sm font-medium px-4 py-2 rounded-full flex items-center gap-1"
              >
                <img
                  loading="lazy"
                  src="/text-2.png"
                  className="md:w-4 md:h-4 w-3  h-3"
                />{" "}
                Draft
              </button>
              <button
                onClick={() => navigate("/portal/dao/proposal-form")}
                className="border border-red-600  button-gradient-bg  text-white text-sm font-medium px-4 py-2 rounded-full flex items-center gap-1"
              >
                <span className="text-xl">+</span> New proposal
              </button>
            </div>
          </div>
          {/* Table */}
          <ProposalTable allProposals={allProposals} />
        </div>
      </div>
    </>
  );
};

export default ProposalList;

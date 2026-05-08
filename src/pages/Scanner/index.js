import React, { useEffect, useRef, useState } from "react";
import { getScannerReq } from "../../utils/apiHandlers";
import { useNavigate } from "react-router-dom";
import Spinner from "../../components/loaders/Spinner";

const Scanner = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [mstScannerData, setMstScannerData] = useState([]);

  const getScannerTable = async () => {
    setIsLoading(true);
    const res = await getScannerReq("/tokens");
    const { data, status, error } = res;
    if (status) {
      setMstScannerData(data);
      setIsLoading(false);
    } else if (error) {
      console.log(error);
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    window?.scrollTo(0, 0);
  }, []);

  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
      getScannerTable();
      isMounted.current = true;
    }
  }, []);

  return (
    <>
      {isLoading && <Spinner />}
      <div className="text-start md:text-center">
        <p className="text-[#ff0000b3] font-bold leading-[30px] md:leading-[51.3px] text-[22px] md:text-[28px] mt-4 md:mt-6 text-start">
          MST Validator | Fractional Ownership Scanner
        </p>
        <p className="text-[#EAEAEA] text-12px md:text-14 font-semibold leading-5 mt-4 text-start">
          Seamlessly access and verify fractional ownership details directly
          from the blockchain. Ensure transparency, authenticity, and real-time
          data visibility for all tokenized fractions, Follow these steps to
          access the data in custom code :
        </p>
        <p className="text-[#EAEAEA] text-12px md:text-14 font-semibold leading-5 mt-4 text-start">
          Connect to the RPC Provider using existing blockchain libraries.
        </p>
        <p className="text-[#EAEAEA] text-12px md:text-14 font-semibold leading-5 mt-4 text-start">
          <span>RPC Endpoint :</span>{" "}
          <span
            // onClick={() =>
            //   window.open("https://mariorpc.mstblockchain.com", "_blank")
            // }
            className="text-[#ff0000b3]  "
          >
            https://mariorpc.mstblockchain.com
          </span>
        </p>
        <p className="text-[#EAEAEA] text-12px md:text-14 font-semibold leading-5 mt-4 text-start">
          Query the Blockchain to retrieve all token transfers from the
          ValidatorNodeFractionToken contract. <br />
          Contract Address: 0xA7060B2ac04c9b4d6BfC2D688953fC959Ef07C6e
        </p>
        <p className="text-[#EAEAEA] text-12px md:text-14 font-semibold leading-5 mt-4 text-start">
          Use the tool below to instantly access and verify real-time ownership
          data with complete accuracy.
        </p>
      </div>
      <div className="h-auto ">
        <div className="mt-5 flex justify-center  ">
          <div className="mt-5 w-full  rounded-xl bg-transparent border border-[#730000] p-6 shadow-md">
            <div className="mb-4 flex  items-center justify-start gap-3 ">
              <h2 className="text-lg font-light text-white">MST Validator</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#730000] text-white">
                  <tr>
                    <th className="p-4 text-left"></th>
                    <th className="p-4 text-left">Token</th>
                    <th className="p-4 text-left">Address</th>
                    <th className="p-4 text-left">Market Cap</th>
                    <th className="p-4 text-left">Total Supply</th>
                    <th className="p-4 text-left">Holders</th>
                  </tr>
                </thead>
                <tbody>
                  {mstScannerData.map((token, index) => (
                    <tr key={token.id} className="border ">
                      <td className="py-3 px-4 text-white">{index + 1}</td>
                      <td className="cursor-pointer p-3 text-white ">
                        {token.name}
                      </td>
                      <td
                        onClick={() =>
                          navigate(`/portal/token/${token?.address}`)
                        }
                        className="cursor-pointer py-3 px-4 text-white hover:underline"
                      >
                        {token.address} [{token.symbol}]
                      </td>
                      <td className="py-3 px-4 text-white">N/A</td>
                      <td className="py-3 px-4 text-white">
                        {token.totalSupply}
                      </td>
                      <td className="py-3 px-4 text-white">
                        {token.totalHolders}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Scanner;

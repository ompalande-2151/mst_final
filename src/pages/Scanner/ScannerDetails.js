import React, { useEffect, useRef, useState } from "react";
import { IoInformationCircle } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "../../components/loaders/Spinner";
import { getScannerReq } from "../../utils/apiHandlers";
import { reactIcons } from "../../utils/icons";

const ScannerDetails = () => {
  const { address } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [walletDetails, setWalletDetails] = useState({});
  const [holdars, setHoldars] = useState([]);
  const [skip, setSkip] = useState(0);
  const take = 15;
  const navigate = useNavigate();
  const triggerIndex = 12;
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef(null);
  const getScannerDetails = async () => {
    setIsLoading(true);
    const res = await getScannerReq(`/tokens/${address}`);
    const { data, status, error } = res;
    if (status) {
      setWalletDetails(data);
      setIsLoading(false);
    } else if (error) {
      console.log(error);
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  };

  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
      getScannerDetails();
      isMounted.current = true;
    }
  }, []);

  const getTokenHoldars = async (newSkip) => {
    if (!hasMore) return;
    // setIsLoading(true);
    const res = await getScannerReq(
      `/tokens/${address}/holders?skip=${newSkip}&take=${take}`
    );
    const { data, status, error } = res;
    if (status) {
      setHoldars((prev) => [...prev, ...data]);
      setHasMore(data.length === take); // Stop fetching if fewer than 'take' items are returned
    } else {
      console.log(error);
    }

    // setIsLoading(false);
  };

  useEffect(() => {
    getTokenHoldars(skip);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      window?.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  }, []);

  useEffect(() => {
    if (!observer.current || holdars.length < triggerIndex) return;
    const observerInstance = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          setSkip((prevSkip) => prevSkip + take);
        }
      },
      { threshold: 1 }
    );

    observerInstance.observe(observer.current);

    return () => observerInstance.disconnect();
  }, [isLoading, holdars]);

  useEffect(() => {
    if (skip > 0) {
      getTokenHoldars(skip);
    }
  }, [skip]);

  return (
    <>
      {isLoading && <Spinner />}
      <div className="w-full ">
        <div className="py-3 px-2 md:py-6 md:px-6">
          {/* Address Details Card */}
          <div className="rounded-lg bg-gradient-1 px-3 py-4 shadow-md px-6 py-6">
            <div className="flex flex-col justify-between gap-1 flex-row items-start gap-4">
              <div className="flex gap-3">
                {" "}
                <button
                  onClick={() => {
                    navigate(-1);
                  }}
                  className="w-8 h-8 flex-center text-white bg-common rounded-full text-3xl hidden lg:flex"
                >
                  {reactIcons.arrowleft}
                </button>
                <div className="w-full w-auto">
                  <h2 className="text-base text-lg text-white">
                    Address Details
                  </h2>

                  <p className="break-all font-mono text-xs text-white font-semibold  text-sm">
                    {address}
                  </p>
                </div>
              </div>
            </div>

            {/* Address Details Data */}
            <div className="mt-10 flex flex-col  gap-4 text-xs text-sm">
              {[
                {
                  label: "Token",
                  value:
                    walletDetails?.name +
                    " " +
                    "[" +
                    walletDetails?.symbol +
                    "]"
                },

                { label: "Total Holders", value: walletDetails?.totalHolders },
                { label: "Total Supply", value: walletDetails?.totalSupply },
                {
                  label: "Total Transfers",
                  value: walletDetails?.totalTransfers
                },
                {
                  label: "Type",
                  value: walletDetails?.type,
                  highlight: true
                }
              ].map(({ label, value, highlight }, index) => (
                <div
                  key={index}
                  className="flex md:flex-row flex-col items-start"
                >
                  <div className="flex w-full md:w-1/3  items-center leading-5 text-gray-400">
                    <IoInformationCircle size={18} className="mr-1" /> {label}
                  </div>
                  <div
                    className={`w-full md:w-2/3  mt-1 md:mt-0 lg:px-0 text-white ${
                      highlight ? "text-red-500" : ""
                    }`}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mt-6 rounded-lg bg-transparent border border-[#730000] p-3 pb-5 shadow-md p-4">
            <div className="flex flex-wrap overflow-x-auto border-b">
              <button className="whitespace-nowrap rounded-t-md bg-[#730000] px-3 py-2 text-[12px] text-white px-4 text-[14px]">
                Transactions
              </button>
            </div>
            <div className="py-4 px-0 md:px-4  ">
              {holdars.length > 0 ? (
                <>
                  {holdars.map((item, index) => (
                    <div
                      key={index}
                      className="mt-3 flex flex-col  items-stretch justify-between rounded-lg border border-white bg-gradient-1 shadow-sm flex-row items-center"
                    >
                      <div className="flex flex-col md:flex-col px-3 py-3 text-[10px] px-4 py-4">
                        <p className="mt-1 text-[10px] text-xs text-white text-sm break-all">
                          {item?.account}
                        </p>
                        <p className="mt-1 text-xs  text-gray-400 text-sm">
                          {item?.tokens} VNFT{" "}
                          {(
                            (Number(item?.tokens) /
                              walletDetails?.totalSupply) *
                            100
                          ).toFixed(4)}
                          %
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={observer} className="h-10" />
                </>
              ) : (
                <div className="mt-5 rounded-lg border border-white p-3 text-center p-4">
                  <p className="mt-2 text-[9px] font-semibold text-white text-[10px]">
                    There are no transactions for this address.
                  </p>
                </div>
              )}
              {isLoading && (
                <p className="text-white text-center mt-3">Loading...</p>
              )}
            </div>
          </div>
        </div>
      </div>{" "}
    </>
  );
};

export default ScannerDetails;

import React, { useEffect, useState } from "react";
import { getImageUrl, getScannerDataReq } from "../../../utils/apiHandlers";
import { toast } from "react-toastify";
import { timeAgo } from "../../../utils/constants";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Transactions = () => {
  const [transactionData, setTransactionData] = useState([]);
  const [blockData, setBlockData] = useState([]);
  const [loading, setLoading] = useState(true); // 🔹 new state
  const {t}=useTranslation("homepage");

  const getTransaction = async () => {
    try {
      const res = await getScannerDataReq("/main-page/transactions");
      const { status, data } = res;
      if (status && Array.isArray(data)) {
        const filtered = data
          .map((trx) => ({
            hash: trx?.hash,
            from: trx?.from?.hash,
            to: trx?.to?.hash,
            timestamp: trx?.timestamp
          }))
          .filter((item) => item.hash); // 🔹 blank / invalid hata do

        setTransactionData((prev) => {
          const newOnes = filtered.filter(
            (item) => !prev.some((p) => p.hash === item.hash)
          );
          return [...newOnes, ...prev].slice(0, 5);
        });
      }
    } catch (error) {
      toast.error(error.message || "Transaction fetch error");
    }
  };

  const getBlock = async () => {
    try {
      const res = await getScannerDataReq("/main-page/blocks");
      const { status, data } = res;
      if (status && Array.isArray(data)) {
        const filtered = data
          .map((block) => ({
            number: block?.height,
            hash: block?.hash,
            transactions_count: block?.transactions_count,
            rewards: block?.rewards,
            timestamp: block?.timestamp
          }))
          .filter((item) => item.hash && item.number && item.timestamp);

        setBlockData((prev) => {
          const newOnes = filtered.filter(
            (item) => !prev.some((p) => p.hash === item.hash)
          );
          return [...newOnes, ...prev].slice(0, 5);
        });
      }
    } catch (error) {
      toast.error(error.message || "Block fetch error");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([getTransaction(), getBlock()]);
      setLoading(false); // 🔹 data aane ke baad skeleton hata do
    };

    fetchData();

    const interval = setInterval(() => {
      getTransaction();
      getBlock();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // 🔹 Skeleton UI Component
  const SkeletonItem = () => (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border border-red-900/40 rounded-[14px] mb-3 px-3 sm:px-[14px] py-3 bg-[#180000]">
      <div className="flex items-center gap-4">
        <div className="h-8 w-8 sm:h-[34px] sm:w-[34px] bg-red-900/40 rounded-full"></div>
        <div className="flex flex-col gap-2">
          <div className="h-3 w-24 bg-red-900/40 rounded"></div>
          <div className="h-3 w-16 bg-red-900/40 rounded"></div>
        </div>
      </div>
      <div className="h-3 w-20 bg-red-900/40 rounded mt-2 sm:mt-0"></div>
    </div>
  );
  return (
    <div className="py-20 bg-[linear-gradient(78.79deg,#720000_-18.84%,#000000_30.39%)]">
      <div className="max-w-[1600px] border-box lg:px-10 pxxl:px-0 mx-auto px-5 ">
        <h2
          data-aos="fade-right"
          className="font-48 text-center md:text-left text-white font-orbitron mb-10 sm:mb-14 leading-tight md:leading-[75px]"
        >
         {t("Ledger_Breathes_Title1")} <br className="hidden sm:block" /> {t("Ledger_Breathes_Title2")}
        </h2>

        <div className="2lg:bg-black text-white 2lg:px-8 py-5 gap-6 grid grid-cols-1 2lg:grid-cols-2">
          {/* LATEST BLOCKS */}
          <div className="overflow-hidden">
            <h3 className="font-20 font-semibold mb-4 font-orbitron">
              {t("LATEST_BLOCKS")}
            </h3>
            <ul className="bg-[#250000] px-3 sm:px-[10px] py-4 sm:py-[14px] rounded-[10px]">
              {loading
                ? // 🔹 show 5 skeleton
                  [...Array(5)].map((_, i) => <SkeletonItem key={i} />)
                : blockData.map((item, index) => {
                    return (
                      <>
                        {item.hash && (
                          <motion.li
                            key={item.hash}
                            initial={
                              index === 0
                                ? {
                                    backgroundColor: "rgba(255,0,0,0.3)",
                                    opacity: 0
                                  }
                                : {}
                            }
                            animate={
                              index === 0
                                ? {
                                    backgroundColor: "rgba(0,0,0,0)",
                                    opacity: 1
                                  }
                                : {}
                            }
                            transition={index === 0 ? { duration: 1 } : {}}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between border border-primary-300 rounded-[14px] mb-3 px-3 sm:px-[14px] py-3 bg-[linear-gradient(54.28deg,#410000_3.34%,#000000_18.49%,#000000_74.36%,#410000_107.65%),linear-gradient(114.3deg,rgba(85,0,0,0.2)_26.81%,rgba(50,25,25,0.2)_93.16%)]"
                          >
                            {/* left */}
                            <div className="gap-3 sm:gap-5 flex items-center mb-2 sm:mb-0">
                              <img
                                loading="lazy"
                                src={getImageUrl(
                                  "/public/images/home/blocks.svg"
                                )}
                                className="h-8 w-8 sm:h-[34px] sm:w-[34px]"
                                alt=""
                              />
                              <div className="flex flex-col items-start">
                                <h4 className="text-[14px] sm:text-[16px] font-orbitron font-bold underline">
                                  <Link
                                    target="_blank"
                                    to={`https://mstscan.com/block/${item?.number}`}
                                  >
                                    {item?.number}
                                  </Link>
                                </h4>
                                  <p className="text-[12px] font-orbitron">
                                    {(() => {
                                      const diff = Math.floor((Date.now() - new Date(item.timestamp)) / 1000);
                                      if (diff < 5) return t("Just_Now", "Just now");
                                      if (diff < 60) return `${diff}s ${t("Ago", "ago")}`;
                                      if (diff < 3600) return `${Math.floor(diff / 60)}m ${t("Ago", "ago")}`;
                                      return `${Math.floor(diff / 3600)}h ${t("Ago", "ago")}`;
                                    })()}
                                  </p>
                              </div>
                            </div>

                            {/* middle */}
                            <div className="mb-2 sm:mb-0">
                              <h4 className="text-[14px] sm:text-[16px] font-orbitron font-bold">
                                <Link
                                  target="_blank"
                                  to={`https://mstscan.com/block/${item?.hash}`}
                                >
                                  {" "}
                                  <span className="underline">
                                    {t("Hash")}: {item?.hash.slice(0, 5) +
                                      "..." +
                                      item?.hash.slice(-4)}
                                  </span>
                                </Link>
                              </h4>
                              <p className="text-[14px] sm:text-[16px] font-orbitron">
                                {item?.transactions_count} {t("TX", "TX")}
                              </p>
                            </div>

                            {/* right */}
                            <h4 className="text-[14px] sm:text-[16px] font-orbitron font-semibold">
                              {item?.rewards && item.rewards.length > 0
                                ? item.rewards
                                    .reduce(
                                      (acc, r) => acc + (r.reward || 0),
                                      0
                                    )
                                    .toFixed(2)
                                : "0.00"}
                              MSTC
                            </h4>
                          </motion.li>
                        )}
                      </>
                    );
                  })}
            </ul>
          </div>

          {/* LATEST TRANSACTIONS */}
          <div className="overflow-hidden">
            <h3 className="font-20 font-orbitron font-semibold mb-4">
              {t("LATEST_TRANSACTIONS")}
            </h3>
            <ul className="bg-[#250000] px-3 sm:px-[10px] py-4 sm:py-[14px] rounded-[10px]">
              {loading
                ? [...Array(5)].map((_, i) => <SkeletonItem key={i} />)
                : transactionData.map((item, index) => {
                    return (
                      <>
                        {item?.hash && (
                          <motion.li
                            key={item?.hash}
                            initial={
                              index === 0
                                ? {
                                    backgroundColor: "rgba(255,0,0,0.3)",
                                    opacity: 0
                                  }
                                : {}
                            }
                            animate={
                              index === 0
                                ? {
                                    backgroundColor: "rgba(0,0,0,0)",
                                    opacity: 1
                                  }
                                : {}
                            }
                            transition={index === 0 ? { duration: 1 } : {}}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between border border-primary-300 rounded-[14px] mb-3 px-3 sm:px-[14px] py-3 bg-[linear-gradient(54.28deg,#410000_3.34%,#000000_18.49%,#000000_74.36%,#410000_107.65%),linear-gradient(114.3deg,rgba(85,0,0,0.2)_26.81%,rgba(50,25,25,0.2)_93.16%)]"
                          >
                            {/* content left + middle */}
                            <div className="gap-3 sm:gap-5 flex items-center mb-2 sm:mb-0">
                              <img
                                loading="lazy"
                                src={getImageUrl(
                                  "/public/images/home/transactions1.svg"
                                )}
                                className="h-8 w-8 sm:h-[34px] sm:w-[34px]"
                                alt=""
                              />
                              <div className="flex flex-col items-start">
                                <h4 className="text-[14px] sm:text-[16px] font-orbitron font-bold underline">
                                  <Link
                                    target="_blank"
                                    to={`https://mstscan.com/tx/${item?.hash}`}
                                  >
                                    {" "}
                                    {item?.hash.slice(0, 5) +
                                      "..." +
                                      item?.hash.slice(-4)}
                                  </Link>
                                </h4>
                                  <p className="text-[12px] font-orbitron">
                                    {(() => {
                                      const diff = Math.floor((Date.now() - new Date(item.timestamp)) / 1000);
                                      if (diff < 5) return t("Just_Now", "Just now");
                                      if (diff < 60) return `${diff}s ${t("Ago", "ago")}`;
                                      if (diff < 3600) return `${Math.floor(diff / 60)}m ${t("Ago", "ago")}`;
                                      return `${Math.floor(diff / 3600)}h ${t("Ago", "ago")}`;
                                    })()}
                                  </p>
                              </div>
                            </div>

                            <div className="mb-2 sm:mb-0">
                              <h4 className="text-[14px] sm:text-[16px] font-orbitron font-bold">
                                <Link
                                  target="_blank"
                                  to={`https://mstscan.com/address/${item?.from}`}
                                >
                                  {" "}
                                  <span className="underline">
                                    {t("From")}: {item?.from.slice(0, 5) +
                                      "..." +
                                      item?.from.slice(-4)}
                                  </span>
                                </Link>
                              </h4>
                              <h4 className="text-[14px] sm:text-[16px] font-orbitron font-bold">
                                <Link
                                  target="_blank"
                                  to={`https://mstscan.com/address/${item?.to}`}
                                >
                                  {" "}
                                  <span className="underline">
                                    {t("To")}: {item?.to.slice(0, 5) +
                                      "..." +
                                      item?.to.slice(-4)}
                                  </span>{" "}
                                </Link>
                              </h4>
                            </div>
                          </motion.li>
                        )}
                      </>
                    );
                  })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;

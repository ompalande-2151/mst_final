import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { postAuthReq, postReq } from "../../../utils/apiHandlers";
import { helper } from "../../../helpers";
import { reactIcons } from "../../../utils/icons";
import { toast } from "react-toastify";
import Loader from "../../../components/loaders/Loader";

const GrowthCalculaterCol = ({ fractionVal, setForm, form, handleExplore }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [calcultePrice, setCalcultePrice] = useState();
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (value <= 100) {
      const data = value * fractionVal;
      setCalcultePrice(data);
      setForm({
        ...form,
        [name]: value,
      });
    }

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(() => {
      getCurrentStage(value);
    }, 1000);
  };
  const debounceTimeout = useRef(null);
  const handleBuy = async () => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const payload = {
        fraction: form.fraction,
      };
      const res = await postAuthReq("/purchase/node-fraction-price", payload);
      const { status } = res;
      if (status) {
        navigate("/portal/login");
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  const getCurrentStage = async (val) => {
    const res = await postReq("/purchase/node-fraction-price");
    const { data, status } = res;
    if (status) {
      let sum = 0;
      let currentValue = val;
      for (let i = 0; i < val; i++) {
        let percentage =
          data.firstFractionBlockRewardPercent -
          (data.currentNodeFractionIndex - i) *
            data?.fractionBlockRewardDecrementConstant;
        let findValue = helper.twoYearsReward * (percentage / 100);
        // eslint-disable-next-line no-unused-vars
        sum += findValue;
        // eslint-disable-next-line no-unused-vars
        currentValue--;
      }
    }
  };

  const handleIncrement = (name) => {
    setForm((prevForm) => {
      const currentValue = parseFloat(prevForm[name]) || 0;
      if (currentValue < 99) {
        const newValue = currentValue + 1;

        setCalcultePrice(newValue * fractionVal);

        return {
          ...prevForm,
          [name]: newValue,
        };
      }
      return prevForm;
    });
  };

  const handleDecrement = (name) => {
    setForm((prevForm) => {
      const currentValue = parseFloat(prevForm[name]) || 0;
      if (currentValue > 1) {
        const newValue = currentValue - 1;

        setCalcultePrice(newValue * fractionVal);

        return {
          ...prevForm,
          [name]: newValue,
        };
      }
      return prevForm;
    });
  };
  useEffect(() => {
    if (fractionVal) {
      setCalcultePrice(fractionVal);
    }
  }, [fractionVal]);
  const calculateGst =
    calcultePrice && calcultePrice + calcultePrice * (18 / 100);
  const calculateGstForPrice = calcultePrice && calcultePrice * (18 / 100);
  return (
    <div className="flex flex-col w-full mt-0 md:mt-6">
      <div className="mt-0 md:mt-8 flex flex-col lg:flex-row w-full gap-8 lg:gap-28">
        <div className="col-span-1 w-full mb-0 md:mb-8 lg:mb-0 mt-4 md:mt-16">
          <h3 className="text-white font-bold font-orbitron text-3xl lg:text-[65px] leading-[30px] pmd:leading-[50px] plg:leading-[70px]">
            {/* Experience the Explosive Growth */}
            Participate as a Validator in the MST Network
          </h3>
          <p className="text-[#AFAFAF] font-touche text-sm md:text-[16px] lg:text-[18px] leading-[20px] md:leading-[20px] lg:leading-[25px] mt-3 md:mt-6">
            {/* Join the MST chain revolution As a validator, seize high rewards
            while prices are low. Our five-stage node sale offers exclusive
            advantages. Invest now to maximize your potential! */}
            Become a validator on the MST chain and contribute to maintaining a
            secure and efficient decentralized infrastructure. Validator
            participation enables block validation and helps ensure the
            integrity and reliability of the network.
          </p>

          <h2 className="text-16 font-orbitron font-bold md:text-[18px] mt-3 md:mt-6 lg:text-[22px] text-white flex items-center">
            Disclaimer
          </h2>

          <p className="text-white font-touche text-12 md:text-[14px] lg:text-[14px] leading-[20px] md:leading-[20px] lg:leading-[25px] mt-1 md:mt-2">
            * Any validator rewards, if applicable, are generated solely
            according to the MST protocol rules and are not guaranteed.
            Validation participation does not constitute an investment, deposit,
            or financial product. Returns are not assured and may vary based on
            network performance and protocol parameters.{" "}
          </p>
        </div>

        <div className="col-span-1 w-full">
          <div className="flex justify-end">
            <p className="text-white text-xs">
              Price shown is for validator node software license / fractional
              node access.
            </p>
          </div>
          <div className="flex justify-between items-center mb-3">
            <div>
              <h2 className="text-16 font-orbitron font-bold md:text-[28px] lg:text-[32px] text-white flex items-center">
                Alchemy Nodes
                <span className="ml-1 text-20 pt-[6px]">{reactIcons.info}</span>
              </h2>
            </div>
            <h4 className="md:!text-16 !text-14   text-white text-end md:text-end">
              200 MSTC / block validation
            </h4>
          </div>
          <div className="bg-common rounded-sm w-full relative py-3 border border-[#FFFFFF] mb-4 md:mb-0">
            <div className="w-full flex flex-col justify- items-center pt-4">
              <div className="calculate-border-red mb-4 w-[90%] bg-[#0F0F0F] text-white rounded-lg p-1 py-3 flex justify-between items-center">
                <p className="text-sm lg:text-[12px] text-white ml-2">
                  Enter the number of the fraction 
                </p>
                <div className="relative inline-block">
                  <input
                    type="number"
                    className="text-16 lg:text-18 text-white bg-[#0F0F0F] w-[150px] h-[35px] md:w-[130px] md:h-[80%] py-3 rounded-md shadow-lg text-end border-b-2 border-b-[#730000] border-l-2 border-l-[#730000] lg:w-[214px] focus:border-l-[#730000] focus:border-b-[#730000] pr-8 font-semibold"
                    placeholder="0"
                    step="1"
                    min={1}
                    value={form.fraction}
                    name="fraction"
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    onClick={() => handleIncrement("fraction")}
                    className="absolute text-12 lg:text-14 right-2 top-0 lg:top-[10px] h-[17px] w-[17px] flex items-center justify-center text-white rounded-full"
                  >
                    ▲
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDecrement("fraction")}
                    className="absolute right-2 text-12 lg:text-14 bottom-[3px] lg:bottom-[10px] h-[17px] w-[17px] flex items-center justify-center text-white rounded-full"
                  >
                    ▼
                  </button>
                </div>
              </div>
              <div className="calculate-border-gray mb-4 w-[90%] bg-[#0F0F0F] text-white rounded-lg p-1 py-[5px] flex justify-between items-center">
                <p className="text-sm lg:text-[12px] text-white ml-2">Price</p>
                <div className="relative flex items-center">
                  <input
                    type="number"
                    className="text-14 lg:text-16 font-semibold text-white bg-[#0F0F0F] w-[140px] h-[30px] md:w-[150px] md:h-[80%] rounded-md shadow-lg text-end lg:w-[210px]"
                    placeholder="Price"
                    step="1"
                    value={calcultePrice && calcultePrice?.toFixed(2)}
                  />
                  <span className="absolute left-2 text-white font-semibold">
                    INR
                  </span>
                </div>
              </div>
              <div className="calculate-border-gray mb-4 w-[90%] bg-[#0F0F0F] text-white rounded-lg p-1 py-[5px] flex justify-between items-center">
                <p className="text-sm lg:text-[12px] text-white ml-2">
                  GST (18%)
                </p>
                <div className="relative flex items-center">
                  <span className="text-14 lg:text-16 font-semibold pb-[25px] lg:pb-2 text-white bg-[#0F0F0F] w-[140px] h-[30px] md:w-[150px] md:h-[80%] rounded-md shadow-lg text-end lg:w-[210px] p-[8px] pr-3 border">
                    {calculateGstForPrice && calculateGstForPrice?.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="calculate-border-gray mb-4 w-[90%] bg-[#0F0F0F] text-white rounded-lg p-1 py-[5px] flex justify-between items-center">
                <p className="text-sm lg:text-[12px] text-white ml-2">
                  Payable amount including GST
                </p>
                <div className="relative flex items-center">
                  <span className="text-14 lg:text-16 font-semibold  pb-[25px] lg:pb-2 text-white bg-[#0F0F0F] w-[140px] h-[30px] md:w-[150px] md:h-[80%] rounded-md shadow-lg text-end lg:w-[210px] p-[8px] pr-3 border">
                    {(calculateGst && calculateGst.toFixed(2)) || 0}
                  </span>
                  <span className="absolute left-2 text-white font-semibold">
                    INR
                  </span>
                </div>
              </div>
              <div className="flex justify-start w-full">
                <p className="text-white text-xs w-[90%] mx-auto">
                  * Rewards, if any, are protocol-determined and are not
                  guaranteed. (* condition is applied.)
                </p>
              </div>

              <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 md:px-[35px] mt-4 gap-4">
                {/* <div className="bg-white rounded-md p-3 px-4 font-semibold w-full md:w-auto">
                  <button
                    type="button"
                    className="text-[#0F0F0F] w-full text-12 md:text-16"
                    onClick={handleExplore}
                  >
                    Explore the Calculation
                  </button>
                </div> */}
                <div
                  className="bg-[#730000] p-3 px-3 md:px-[40px] rounded-md border-b-2 border-b-white border-r-2 border-r-white w-full md:w-auto"
                  onClick={handleBuy}
                >
                  <button
                    type="button"
                    className="text-12 md:text-16 text-white font-semibold w-full"
                  >
                    {isLoading ? <Loader /> : "Login Now"}
                  </button>
                </div>
              </div>
              <div className="mt-3  text-white px-[30px] md:px-[35px] w-full ">
                <span>Don't have an account? </span>{" "}
                <span
                  onClick={() => navigate("/portal/register")}
                  className=" cursor-pointer underline"
                >
                  {" "}
                  Register as a new user.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrowthCalculaterCol;

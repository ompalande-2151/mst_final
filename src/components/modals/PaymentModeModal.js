import { Dialog, DialogContent } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { reactIcons } from "../../utils/icons";
import { getAuthReq } from "../../utils/apiHandlers";
import { toast } from "react-toastify";

const PaymentModeModal = ({
  open,
  setOpen,
  handlePhonePay,
  handleMannualPay,
  setPayType,
  handleBuyOnlineNodes,
  paymentMethod,
  setPaymentMethod,
  setPaymentMethodType,
  totalPriceInclusiveGst
}) => {
  const [isGatway, setIsGatway] = useState();
  const hasFetchedRef = useRef(false);
  useEffect(() => {
    const fetchPaymentGatwayConfig = async () => {
      if (hasFetchedRef.current) return;
      hasFetchedRef.current = true;

      const res = await getAuthReq(`/portal-configuration`);
      const { status, data } = res;
      if (status) {
        setIsGatway(data?.data?.isGatewayActive);
      }
    };
    fetchPaymentGatwayConfig();
  }, []);

  return (
    <>
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
          setPaymentMethod(false);
          localStorage.removeItem("paymentMethod");
        }}
        scroll={"paper"}
        fullWidth={true}
        maxWidth={"sm"}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{
          "& .MuiPaper-root": {
            background:
              "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
            color: "#ffffff",
            border: "1px solid #730000"
          }
        }}
      >
        <DialogContent dividers={true}>
          <div className="text-14 p-2 relative">
            {!paymentMethod && (
              <>
                <div className="text-white font-bold text-16 md:text-20 text-center">
                  Select Payment Mode
                </div>
                <div className="my-6 md:my-10 flex justify-center gap-3">
                  {" "}
                  <button
                    type="button"
                    onClick={() => {
                      if (totalPriceInclusiveGst > 50000) {
                        setPaymentMethod(true);
                      } else {
                        handleMannualPay();
                        setPayType("Offline");
                        setPaymentMethodType("ViaUPI");
                        localStorage.setItem("paymentMethod", "ViaUPI");
                      }
                    }}
                    className="text-white py-2 flex items-center justify-center px-2 bg-gradient-red w-[75px] rounded-md gap-1 font-normal border border-[#EE0000]  md:w-[135px]"
                  >
                    <span className="text-[15px]">Offline</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isGatway) {
                        handleBuyOnlineNodes();
                      } else {
                        toast.error(
                          "Currently unavailable. Please try again later."
                        );
                      }
                    }}
                    className="text-white py-2 flex items-center justify-center px-2 bg-gradient-red w-[75px] rounded-md gap-1 font-normal border border-[#EE0000]  md:w-[135px]"
                  >
                    <span className="text-[15px]">Online</span>
                  </button>
                </div>
              </>
            )}

            {paymentMethod && (
              <>
                <div className="text-white font-bold text-16 md:text-20 text-center">
                  Please select payment method
                </div>
                <div className="my-6 md:my-10 flex justify-center gap-3">
                  {" "}
                  <button
                    type="button"
                    onClick={() => {
                      handleMannualPay();
                      setPayType("Offline");
                      setPaymentMethodType("ViaUPI");
                      localStorage.setItem("paymentMethod", "ViaUPI");
                    }}
                    className="text-black py-2 flex-col md:flex-row flex items-center justify-center px-2 bg-white w-[90px] rounded-md gap-1 font-normal border border-[#EE0000]  md:w-[135px]"
                  >
                    <img
                      loading="lazy"
                      src="/images/upi.svg"
                      className="object-contain mx-auto md:mx-0"
                      alt=""
                    />
                    <span className="text-[15px]">UPI ID</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleMannualPay();
                      setPayType("Offline");
                      setPaymentMethodType("ViaACCOUNT");
                      localStorage.setItem("paymentMethod", "ViaACCOUNT");
                    }}
                    className="text-black py-2 flex-col md:flex-row flex items-center justify-center px-2 bg-white w-[90px] rounded-md gap-1 font-normal border border-[#EE0000]  md:w-[135px]"
                  >
                    <img
                      loading="lazy"
                      src="/images/bank.svg"
                      className="object-contain mx-auto md:mx-0"
                      alt=""
                    />
                    <span className="text-[15px] mt-0 md:mt-[2px]">
                      ACCOUNT
                    </span>
                  </button>
                </div>
              </>
            )}

            <div
              onClick={() => {
                setOpen(false);
                setPaymentMethod(false);
                localStorage.removeItem("paymentMethod");
              }}
              className="cursor-pointer absolute top-[-10px] right-[-10px] text-white  text-[20px] md:text-[25px] lg:text-[30px] pl-2"
            >
              {reactIcons.close}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PaymentModeModal;

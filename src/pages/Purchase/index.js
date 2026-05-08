import React, { useEffect, useRef, useState } from "react";
import { getAuthReq, getReq, postAuthReq } from "../../utils/apiHandlers";
import PurchaseTable from "./PurchaseTable";
import { toast } from "react-toastify";
import { isYupError, parseYupError } from "../../utils/Yup";
import {
  addPurchaseValidation,
  addPurchaseViaUPIValidation
} from "../../utils/validation";
import { reactIcons } from "../../utils/icons";
import Loader from "../../components/loaders/Loader";
import { useSelector } from "react-redux";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "../../components/loaders/Spinner";
import useDateFilter from "../../hooks/useDateFilter";
const Purchase = () => {
  const { userData } = useSelector((state) => state?.user || {});
  const GST_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

  const navigate = useNavigate();
  const { numberFraction } = useParams();
  const walletAddress = userData && userData?.meta?.walletAddress;
  const [gstAvailable, setGstAvailable] = useState(false);
  const initialState = {
    purchaseDate: "",
    numberOfFractionToBuy: null,
    paidAmount: null,
    accountNumber: "",
    bankName: "",
    branch: "",
    paymentScreenshot: null,
    walletAddress: "",
    transactionId: "",
    note: "",
    gstNumber: "",
    payMode: ""
  };
  const [focusedInput, setFocusedInput] = useState(null);
  const [form, setForm] = useState(initialState);
  const [formError, setFormError] = useState(initialState);
  const [fractionPrice, setFractionPrice] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const take = 5;
  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const { selectedToDate, selectedFromDate, dateRangeFilterUi } =
    useDateFilter();
  const [purchaseData, setPurchaseData] = useState([]);
  const [paymentMethod, setpaymentMethod] = useState([]);
  const fileInputRef = useRef(null);
  const [gstName, setGstName] = useState("");
  const [gstError, setGstError] = useState("");

  const handleFocus = (name) => {
    setFocusedInput(name);
  };
  const handleBlur = () => {
    setFocusedInput(null);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "gstNumber" && value.length > 15) {
      return;
    } else {
      setGstName("");
    }
    setForm({
      ...form,
      [name]: value
    });
    setFormError({
      ...formError,
      [name]: ""
    });
  };
  const fractionCalculatedPrise = fractionPrice;
  // +
  // fractionPrice?.index *
  //   Number(fractionPrice?.fractionPriceIncrementConstant);

  const totalPriceOfFraction =
    fractionCalculatedPrise &&
    fractionCalculatedPrise * form.numberOfFractionToBuy;
  // ------------current Fraction Price-----------
  const getCurrentFractionPrice = async () => {
    // const res = await postAuthReq(
    //   "/purchase/node-fraction-price",
    //   form.fraction
    // );
    const res = await getReq("/fractions/price");
    const { status, data } = res;
    if (status) {
      // setCurrentFractionPrice(data?.currentNodeFractionPrice);
      setFractionPrice(data);
    }
  };

  useEffect(() => {
    getCurrentFractionPrice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileChange = async (e) => {
    if (!e.target.files[0]) {
      setFormError((prev) => ({
        ...prev,
        paymentScreenshot: "No file selected"
      }));
      return;
    }
    if (e.target.files[0].size > 10485760) {
      setFormError((prev) => ({
        ...prev,
        paymentScreenshot: "File size should not exceed 10MB"
      }));
      // toast.error('File size should not exceed 10MB');
      return;
    }
    const formData = new FormData();
    formData.append("file", e.target.files[0]);
    setImagePreview(URL.createObjectURL(e.target.files[0]));
    try {
      const response = await postAuthReq("/upload", formData);
      if (response.status) {
        setForm({
          ...form,
          [e.target.name]: response?.data?.meta?.filename
        });
        setFormError({ ...formError, [e.target.name]: "" });
      } else {
        toast.error(response.error.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  // ------------purchase list--------------

  const fetchPurchaseData = async (skip, take) => {
    let start = moment(selectedFromDate).startOf("day").toISOString();
    let end = moment(selectedToDate).endOf("day").toISOString();
    const res = await getAuthReq(
      `/users/me/manual-purchase-request?skip=${skip}&take=${take}&startDate=${start}&endDate=${end}`
    );
    const { status, data } = res;
    if (status) {
      setPageCount(data?.count);
      setPurchaseData(data);
      setIsLoading(false);
    }
  };

  const handlePage = (e, page) => {
    e.preventDefault();
    setPageNumber(page);
  };

  useEffect(() => {
    fetchPurchaseData((pageNumber - 1) * take, take);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNumber, take, selectedFromDate, selectedToDate]);

  const handleSubmit = async (e) => {
   e.preventDefault();
   
    if (form.gstNumber) {
      const gstValue = form.gstNumber.toUpperCase().trim();
      if (!GST_REGEX.test(gstValue)) {
        toast.dismiss();
        toast.error("Please enter a valid GST number");
        return;
      }
    }
    if (gstError) {
      toast.dismiss();
      toast.error("Please enter valid gst number");
      return;
    }
    setIsLoading(true);
    e.preventDefault();
    try {
      const payload = {
        ...form,
        amount: totalPriceOfFraction && totalPriceOfFraction
        // walletAddress: walletAddress ? walletAddress : '',
      };
      if (paymentMethod == "ViaUPI") {
        await addPurchaseViaUPIValidation.validate(payload, {
          abortEarly: false
        });
      } else {
        await addPurchaseValidation.validate(payload, {
          abortEarly: false
        });
      }
      const res = await postAuthReq(
        "/purchase/manual-purchase-request",
        payload
      );
      const { status, data } = res;
      if (status) {
        setForm(initialState);
        fileInputRef.current.value = "";
        setIsLoading(false);
        localStorage.removeItem("paymentMethod");
        localStorage.removeItem("gstNumber");
        toast.success(data.status);
        fetchPurchaseData((pageNumber - 1) * take, take);
        setImagePreview(null);
      } else {
        toast.error(res?.error?.message);
        setIsLoading(false);
      }
    } catch (error) {
      if (isYupError(error)) {
        setFormError(parseYupError(error));
        setIsLoading(false);
      } else {
        toast.error(error?.data?.message);
        setIsLoading(false);
      }
      setIsLoading(false);
    }
  };

  const calculateGst =
    totalPriceOfFraction &&
    totalPriceOfFraction + totalPriceOfFraction * (18 / 100);

  const checkGstNumber = async (gstNumber) => {
    const response = await postAuthReq("/kyc/gst-number-varification", {
      gstNumber: gstNumber
    });
    const { data, status, error } = response;
    if (status) {
      setGstName(data?.tradeName);
      setGstError("");
    } else {
      setGstError(error?.message);
      setGstName("");
    }
  };

  useEffect(() => {
    if (form?.gstNumber && form?.gstNumber.length == 15) {
      checkGstNumber(form?.gstNumber);
    }
  }, [form?.gstNumber]);

  useEffect(() => {
    if (numberFraction && Number(numberFraction) > 0) {
      setForm((prev) => ({
        ...prev,
        numberOfFractionToBuy: numberFraction,
        payMode: "1"
      }));
    }
  }, [numberFraction]);

  useEffect(() => {
    if (walletAddress) {
      setForm((prev) => ({
        ...prev,
        walletAddress: walletAddress
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletAddress]);

  useEffect(() => {
    const payMetod = localStorage.getItem("paymentMethod");
    if (payMetod) {
      setpaymentMethod(payMetod);
    } else {
      setpaymentMethod("NoMETHOD");
    }
  }, []);

  useEffect(() => {
    const gstNumber = localStorage.getItem("gstNumber");
    if (gstNumber) {
      setForm((prev) => ({
        ...prev,
        gstNumber: gstNumber
      }));
      setGstAvailable(true);
    }
  }, []);

  return (
    <div className="">
      {isLoading && <Spinner />}
      <div className="flex items-center gap-2 justify-start mb-4 md:mb-10">
        <button
          onClick={() => {
            navigate(-1);
          }}
          className="w-10 h-10 flex-center text-white bg-common rounded-full text-3xl hidden lg:flex"
        >
          {reactIcons.arrowleft}
        </button>{" "}
        <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
          Purchase Receipt
        </h4>
      </div>
      <div className="w-full max-w-[1000px] mx-auto relative z-[9999]">
        <form className="" onSubmit={handleSubmit}>
          <div className="lg:grid grid-cols-1 grid-cols-2 gap-2 mt-4">
            <div className="nput_field mt-3 md:mt-2 lg:mt-3 ">
              <label className="mb-2 block text-white text-10 md:text-14">
                Current Node
              </label>
              <div className="flex justify-between bg-[#0F0F0F] items-center border border-[#BEBEBE] p-[10px] rounded-md">
                <span className="text-[13px] text-[#ffffffcf]">
                  Current Node Price
                </span>
                <div>
                  <span className="text-16 md:text-18 lg:text-20 font-semibold text-white">
                    {fractionCalculatedPrise
                      ? fractionCalculatedPrise?.toFixed(2)
                      : 0}
                  </span>
                  <span className="text-white ml-4 font-semibold text-20">
                    INR
                  </span>
                </div>
              </div>
            </div>
            <div className="input_field mt-3 md:mt-2 lg:mt-3">
              <label className="mb-2 block text-white text-10 md:text-14">
                No. Of Fraction
              </label>
              {/* <input
                type="number"
                placeholder="Enter Number of Fraction"
                name="numberOfFractionToBuy"
                onBlur={handleBlur}
                min={0}
                autoComplete="off"
                onFocus={() => handleFocus("numberOfFractionToBuy")}
                value={form.numberOfFractionToBuy}
                onChange={handleChange}
                onWheel={(e) => e.preventDefault()} // 👈
                yclassName={`bg-[#0F0F0F] text-[#ffffffcf] border text-14 ${
                  focusedInput === "numberOfFractionToBuy"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
                disabled={Number(numberFraction) > 0}
              /> */}
              <input
                type="text"
                placeholder="Enter Number of Fraction"
                name="numberOfFractionToBuy"
                onBlur={handleBlur}
                min={0}
                autoComplete="off"
                onFocus={() => handleFocus("numberOfFractionToBuy")}
                value={form.numberOfFractionToBuy}
                onChange={(e) => {
                  const { name, value } = e.target;
                  if (/^\d*$/.test(value)) {
                    setForm({
                      ...form,
                      [name]: value
                    });
                    setFormError({
                      ...formError,
                      [name]: ""
                    });
                  }
                }}
                className={`bg-[#0F0F0F] text-[#ffffffcf] border text-14 ${
                  focusedInput === "numberOfFractionToBuy"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
                disabled={Number(numberFraction) > 0}
              />

              {formError.numberOfFractionToBuy && (
                <div className="form-eror">
                  {formError.numberOfFractionToBuy}
                </div>
              )}
            </div>
            <div className="nput_field mt-3 md:mt-2 lg:mt-3 ">
              <label className="mb-2 block text-white text-10 md:text-14">
                Total Amount inculsive GST (18%)
              </label>
              <div className="flex justify-between bg-[#0F0F0F] items-center border border-[#BEBEBE] p-[10px] rounded-md">
                <div>
                  <span className="text-16 md:text-18 lg:text-20 font-semibold text-white">
                    {calculateGst && calculateGst?.toFixed(2)}
                  </span>
                  <span className="text-white ml-4 font-semibold text-20">
                    INR
                  </span>
                </div>
              </div>
            </div>
            <div className="input_field mt-3 md:mt-2 lg:mt-3">
              <label className="mb-2 block text-white text-10 md:text-14">
                Amount Paid
              </label>
              <input
                type="number"
                step={0.01}
                placeholder="Enter Amount Paid"
                name="paidAmount"
                onBlur={handleBlur}
                min={0}
                value={form.paidAmount}
                autoComplete="off"
                onFocus={() => handleFocus("paidAmount")}
                onChange={handleChange}
                className={`bg-[#0F0F0F] text-white border text-14 ${
                  focusedInput === "paidAmount"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
              />
              {formError.paidAmount && (
                <div className="form-eror">{formError.paidAmount}</div>
              )}
            </div>
            <div className="input_field mt-3 md:mt-2 lg:mt-3">
              <label className="mb-2 block text-white text-10 md:text-14">
                Purchase Date
              </label>
              <input
                type="date"
                placeholder="Enter Purchase Date"
                name="purchaseDate"
                onBlur={handleBlur}
                autoComplete="off"
                value={form.purchaseDate}
                onFocus={() => handleFocus("purchaseDate")}
                onChange={handleChange}
                max={new Date().toISOString().split("T")[0]}
                className={`bg-[#0F0F0F] text-[#ffffffcf] border text-14 ${
                  focusedInput === "purchaseDate"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
              />
              {formError.purchaseDate && (
                <div className="form-eror">{formError.purchaseDate}</div>
              )}
            </div>
            {paymentMethod != "ViaUPI" && (
              <>
                {" "}
                <div className="input_field mt-3 md:mt-2 lg:mt-3">
                  <label className="mb-2 block text-white text-10 md:text-14">
                    Bank Account Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Bank Account Number"
                    name="accountNumber"
                    onBlur={handleBlur}
                    value={form.accountNumber}
                    min={0}
                    autoComplete="off"
                    onFocus={() => handleFocus("accountNumber")}
                    onChange={handleChange}
                    className={`bg-[#0F0F0F] text-white border text-14 ${
                      focusedInput === "accountNumber"
                        ? "!border-[#EE0000]"
                        : "border-[#BEBEBE]"
                    }`}
                  />
                  {formError.accountNumber && (
                    <div className="form-eror">{formError.accountNumber}</div>
                  )}
                </div>
                <div className="input_field mt-3 md:mt-2 lg:mt-3">
                  <label className="mb-2 block text-white text-10 md:text-14">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Bank Name"
                    name="bankName"
                    value={form.bankName}
                    onBlur={handleBlur}
                    autoComplete="off"
                    onFocus={() => handleFocus("bankName")}
                    onChange={handleChange}
                    className={`bg-[#0F0F0F] text-white border text-14 ${
                      focusedInput === "bankName"
                        ? "!border-[#EE0000]"
                        : "border-[#BEBEBE]"
                    }`}
                  />
                  {formError.bankName && (
                    <div className="form-eror">{formError.bankName}</div>
                  )}
                </div>
                <div className="input_field mt-3 md:mt-2 lg:mt-3">
                  <label className="mb-2 block text-white text-10 md:text-14">
                    Branch Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Branch Name"
                    name="branch"
                    onBlur={handleBlur}
                    autoComplete="off"
                    value={form.branch}
                    onFocus={() => handleFocus("branch")}
                    onChange={handleChange}
                    className={`bg-[#0F0F0F] text-white border text-14 ${
                      focusedInput === "branch"
                        ? "!border-[#EE0000]"
                        : "border-[#BEBEBE]"
                    }`}
                  />
                  {formError.branch && (
                    <div className="form-eror">{formError.branch}</div>
                  )}
                </div>
              </>
            )}
            <div className="input_field mt-3 md:mt-2 lg:mt-3">
              <label className="mb-2 block text-white text-10 md:text-14">
                Wallet Address
              </label>
              <input
                type="text"
                placeholder="Enter Wallet Address"
                name="walletAddress"
                onBlur={handleBlur}
                autoComplete="off"
                onFocus={() => handleFocus("walletAddress")}
                value={form.walletAddress}
                onChange={handleChange}
                className={`bg-[#0F0F0F] text-white border text-14 ${
                  focusedInput === "walletAddress"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
              />
              {formError.walletAddress && (
                <div className="form-eror">{formError.walletAddress}</div>
              )}
            </div>
            <div className="input_field mt-3 md:mt-2 lg:mt-3">
              <label className="mb-2 block text-white text-10 md:text-14">
                UTR ID
              </label>
              <input
                type="text"
                placeholder="Enter UTR ID"
                name="transactionId"
                onBlur={handleBlur}
                autoComplete="off"
                onFocus={() => handleFocus("transactionId")}
                value={form.transactionId.toLowerCase()}
                onChange={handleChange}
                className={`bg-[#0F0F0F] text-white border text-14 ${
                  focusedInput === "transactionId"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
              />
              {formError.transactionId && (
                <div className="form-eror">{formError.transactionId}</div>
              )}
            </div>
            <div
              className={`input_field mt-3 md:mt-2 lg:mt-3 ${
                imagePreview && "flex gap-3"
              }`}
            >
              <div className={`${imagePreview && "w-[calc(100%-82px)]"}`}>
                <label className="mb-2 block text-white text-10 md:text-14">
                  Payment Screenshot
                </label>
                <input
                  type="file"
                  placeholder="Enter Payment Screenshot"
                  name="paymentScreenshot"
                  onBlur={handleBlur}
                  ref={fileInputRef}
                  onFocus={() => handleFocus("paymentScreenshot")}
                  onChange={handleFileChange}
                  className={`bg-[#0F0F0F] text-[#ffffffcf] border text-14 w-full rounded-[8px] p-[9px] ${
                    focusedInput === "paymentScreenshot"
                      ? "!border-[#EE0000]"
                      : "border-[#BEBEBE]"
                  }`}
                />
                {formError.paymentScreenshot && (
                  <div className="form-eror">{formError.paymentScreenshot}</div>
                )}
              </div>
              {imagePreview && (
                <div className="relative">
                  <img
                    loading="lazy"
                    className="w-[72px] h-[82px] rounded-md"
                    src={imagePreview}
                    alt="Payment"
                  />
                  <span
                    className="absolute top-0 right-0 bg-white rounded-full p-[2px] m-[2px] cursor-pointer"
                    onClick={() => setImagePreview(null)}
                  >
                    {reactIcons.close}
                  </span>
                </div>
              )}
            </div>
            <div className="input_field text-white mt-3 md:mt-2 lg:mt-3">
              <label className="mb-2 block text-10 md:text-14">
                GST Number (optional)
              </label>
              <input
                type="text"
                disabled={gstAvailable}
                placeholder="Enter GST Number"
                name="gstNumber"
                onBlur={handleBlur}
                onFocus={() => handleFocus("gstNumber")}
                onChange={handleChange}
                min={1}
                value={form.gstNumber}
                className={`bg-[#0F0F0F] border text-white text-14 ${
                  focusedInput === "gstNumber"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
              />
              {(gstError || gstName) && (
                <span
                  className={`${
                    gstError ? "text-red-500 text-12" : "text-green-500 text-12"
                  }`}
                >
                  {gstError ? `Error: ${gstError}` : `Name: ${gstName}`}
                </span>
              )}
            </div>
            <div className="input_field mb-3 mt-3 lg:mb-0">
              <div className="relative">
                <label className="mb-2 block text-white text-10 md:text-14">
                  Payment Mode
                </label>
                <select
                  onBlur={handleBlur}
                  autoComplete="off"
                  disabled={Number(numberFraction) > 0}
                  onFocus={() => handleFocus("payMode")}
                  value={form.payMode}
                  onChange={handleChange}
                  className={`bg-[#0F0F0F] text-white border text-14 ${
                    focusedInput === "payMode"
                      ? "!border-[#EE0000]"
                      : "border-[#BEBEBE]"
                  }`}
                  name="payMode"
                >
                  <option className="bg-black text-white " value="">
                    Select Payment Mode
                  </option>
                  <option value={1} className="bg-black text-white ">
                    Offline
                  </option>
                  <option value={2} className="bg-black text-white ">
                    Online
                  </option>
                </select>
                <span className="absolute top-[43px] lg:top-[50px] right-[10px]">
                  {reactIcons.arrowDown}
                </span>
              </div>
              {formError.payMode && (
                <div className="form-eror">{formError.payMode}</div>
              )}
            </div>
            <div className="input_field col-span-2 mt-3 md:mt-2 lg:mt-3">
              <label className="mb-2 block text-white text-10 md:text-14">
                Message
              </label>
              <textarea
                type="textarea"
                placeholder="Enter your message or note here..."
                name="note"
                onBlur={handleBlur}
                autoComplete="off"
                onFocus={() => handleFocus("note")}
                value={form.note}
                onChange={handleChange}
                className={`bg-[#0F0F0F] h-[60px] text-white border text-14 ${
                  focusedInput === "note"
                    ? "!border-[#EE0000]"
                    : "border-[#BEBEBE]"
                }`}
              />
            </div>
            <div className="col-span-2 flex lg:flex-row justify-end items-center mt-4 lg:mt-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="text-black py-3 px-4 mr-3 bg-white rounded-md font-semibold border border-[#730000] text-12 md:text-16"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading ? true : false}
                className="text-white rounded-md font-semibold py-3 px-6 bg-[#730000] text-12 md:text-16"
              >
                {isLoading ? <Loader /> : "Submit"}
              </button>
            </div>
          </div>
        </form>
      </div>

      <PurchaseTable
        handlePage={handlePage}
        take={take}
        dateRangeFilterUi={dateRangeFilterUi}
        isLoading={isLoading}
        purchaseData={purchaseData}
        setPageNumber={setPageNumber}
        pageCount={pageCount}
        pageNumber={pageNumber}
      />
    </div>
  );
};
export default Purchase;

import React, { useState } from "react";
import { Pagination } from "@mui/material";
import Loader from "../../components/loaders/Loader";
// import DateRangePickerCustom from "../../components/Forms/DateRangePickerCustom";
import PurchaseRejectModal from "../../components/modals/PurchaseRejectModal";
import ViewPaymentImage from "../../components/modals/ViewPaymentImage";
import { reactIcons } from "../../utils/icons";
import moment from "moment";
// import useDateFilter from "../../hooks/useDateFilter";

const headings = [
  "Sr. no",
  "Payment Screenshot",
  "Number Of Fraction",
  "Amount",
  "Paid Amount",
  "UTR ID",
  "gstNumber",
  "Account Number",
  "Bank Name",
  "Branch",
  "Payment Mode",
  "Wallet Address",
  "Date",
  "Status"
];
const PurchaseTable = ({
  handlePage,
  pageNumber,
  take,
  dateRangeFilterUi,
  isLoading,
  purchaseData,
  setPageNumber,
  pageCount
}) => {
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [viewImg, setViewImg] = useState("");

  const handleOpen = (item) => {
    setOpen(true);
    setRejectReason(item);
  };
  const handleOpenViewImage = (item) => {
    setOpen1(true);
    setViewImg(item);
  };

  return (
    <div className="mt-6">
      {" "}
      <div className="w-full flex justify-end">{dateRangeFilterUi()}</div>
      <div className="overflow-x-auto custom-scroll opacity-[100%] duration-1000">
        <div className="w-full overflow-x-auto">
          <table className="text-xs leading-6 font-normal min-w-[1300px] w-full">
            <thead>
              <tr className="bg-gradient-red rounded-lg text-white">
                {headings.map((item, index) => (
                  <th key={item} className="group whitespace-nowrap">
                    <div
                      className={`py-1 my-1 flex items-center justify-center text-left font-semibold ${
                        index === headings.length - 1
                          ? "border-r-0"
                          : "border-white border-r"
                      }`}
                    >
                      {item}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={12} className="text-center">
                    <Loader />
                  </td>
                </tr>
              ) : purchaseData.data?.length > 0 ? (
                purchaseData.data.map((item, index) => (
                  <tr
                    className="bg-[#181B1D] h-[42px] border-2 border-[#393939] text-white mb-2"
                    key={index}
                  >
                    <td>
                      <div className="text-center border-r border-white whitespace-nowrap">
                        {(pageNumber - 1) * take + index + 1}
                      </div>
                    </td>
                    <td>
                      <div
                        className="flex justify-center items-center border-r border-white"
                        onClick={() => handleOpenViewImage(item)}
                      >
                        <img
                          loading="lazy"
                          crossOrigin="anonymous"
                          className="w-[35px] h-[35px] rounded-full"
                          src={item?.screenShotUrl || "/images/user.png"}
                          alt=""
                        />
                      </div>
                    </td>
                    <td>
                      <div className="text-center border-r border-white whitespace-nowrap">
                        {item?.fractionsCount || 0}
                      </div>
                    </td>
                    <td>
                      <div className="text-center border-r border-white whitespace-nowrap">
                        {item?.amount || 0} INR
                      </div>
                    </td>
                    <td>
                      <div className="text-center border-r border-white whitespace-nowrap">
                        {item?.paidAmount || 0} INR
                      </div>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap">
                        {item?.transactionId || "-"}
                      </span>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap">
                        {item?.gstNumber || "-"}
                      </span>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap">
                        {item?.accountNumber || 0}
                      </span>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap">
                        {item?.bankName || "N/A"}
                      </span>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap">
                        {item?.branch || "N/A"}
                      </span>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap">
                        {item?.payMode == 1 ? "Offline" : "Online" || "N/A"}
                      </span>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap overflow-hidden text-ellipsis ">
                        {item?.walletAddress
                          ? `${item.walletAddress.slice(
                              0,
                              10
                            )}...${item.walletAddress.slice(10, 15)}`
                          : "N/A"}
                      </span>
                    </td>
                    <td>
                      <span className="flex justify-center items-center cursor-pointer border-r border-white whitespace-nowrap">
                        {moment(item?.createdAt).format("YYYY-MM-DD hh:mm A")}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`flex gap-2 justify-center items-center cursor-pointer whitespace-nowrap ${
                          item?.status === "Pending"
                            ? "text-yellow-600"
                            : item?.status === "Accepted"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {item?.status}
                        {item?.status === "Rejected" && (
                          <button
                            className="text-white"
                            onClick={() => handleOpen(item)}
                          >
                            {reactIcons.eyeVisible}
                          </button>
                        )}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={12} className="text-white text-center py-4">
                    Purchase Not Available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="py-4 flex justify-end items-center">
        <Pagination
          count={Math.ceil(pageCount / take)}
          onChange={(e, page) => {
            handlePage(e, page);
            setPageNumber(page);
          }}
          page={pageNumber}
          hideNextButton={pageNumber >= Math.ceil(pageCount / take)}
          hidePrevButton={pageNumber <= 1}
          sx={{
            "& .MuiPaginationItem-root": {
              background: "transparent",
              color: "white",
              "&:hover": {
                background: "rgba(255, 255, 255, 0.1)"
              },
              "&:focus": {
                background: "none",
                outline: "none",
                boxShadow: "none"
              }
            },
            "& .MuiPaginationItem-previousNext": {
              background:
                "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
              color: "white",
              "&:hover": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)"
              },
              "&:focus": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
                outline: "none",
                boxShadow: "none"
              }
            },
            "& .Mui-selected": {
              background:
                "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "50%",
              "&:hover": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)"
              },
              "&:focus": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
                outline: "none",
                boxShadow: "none"
              }
            }
          }}
        />
      </div>
      <PurchaseRejectModal
        open={open}
        setOpen={setOpen}
        rejectReason={rejectReason}
      />
      <ViewPaymentImage open={open1} setOpen={setOpen1} viewImg={viewImg} />
    </div>
  );
};
export default PurchaseTable;

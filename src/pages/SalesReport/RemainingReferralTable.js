import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle, Pagination } from "@mui/material";
import { numberWithCommas } from "../../utils/function";
import { reactIcons } from "../../utils/icons";

const RemainingReferralTable = ({
  headings,
  pageNumber,
  listData,
  handlePage,
  take,
  setPageNumber,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleOpen = (item) => {
    setSelectedItem(item);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedItem(null);
  };
  const rankValues = {
    VALIDATOR: 700000,
    SPARTAN: 1400000,
    SPIDER: 2100000,
    AVENGER: 3500000,
    WARRIOR: 5500000,
    LEGEND: 10100000,
  };
  const userRank = selectedItem?.rank;
  const paidAmount = Number(selectedItem?.paid_amount || 0);
  const TARGET = 700000;

  const targetLeft = Math.max(TARGET - paidAmount, 0);

  const DIRECT_TARGET = 1000000;
  const directReferralAmount = Number(
    selectedItem?.direct_referral_sales_amount || 0,
  );
  const directTargetLeft = Math.max(DIRECT_TARGET - directReferralAmount, 0);

  const TEAM_TARGET = rankValues[userRank] ?? 0;

  const teamSalesAmount = Number(selectedItem?.team_sales_amount || 0);

  const teamTargetLeft = Math.max(TEAM_TARGET - teamSalesAmount, 0);
  return (
    <>
      <div className="overflow-x-auto custom-scroll opacity-[100%] duration-1000">
        <table className="text-xs leading-6 font-normal min-w-[1000px] w-full">
          <thead>
            <tr className="bg-gradient-red text-12 md:text-14 rounded-lg text-white">
              {headings.map((item, index) => {
                return (
                  <th key={item} className="group">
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
                );
              })}
            </tr>
          </thead>
          <tbody>
            {listData.data?.length > 0 ? (
              listData?.data &&
              listData?.data?.map((item, index) => {
                return (
                  <tr
                    className=" bg-[#181B1D] text-12 md:text-14 h-[42px] border-2 border-[#393939] text-white mb-2"
                    key={index}
                  >
                    <td>
                      <div className="text-center border-r border-white">
                        {(pageNumber - 1) * take + index + 1}
                      </div>
                    </td>
                    <td>
                      <div className="text-center border-r border-white">
                        L[{item?.level}]
                      </div>{" "}
                    </td>
                    <td>
                      <div className="text-center border-r border-white">
                        {item?.firstname + " " + item?.lastname}
                      </div>{" "}
                    </td>
                    <td>
                      <div className="text-center border-r border-white">
                        {item?.email}
                      </div>{" "}
                    </td>
                    <td>
                      <div className="text-center border-r border-white">
                        {item?.mobile}
                      </div>{" "}
                    </td>
                    {/* <td className="text-center align-middle">
                      <div
                        onClick={() => handleOpen(item)}
                        className="inline-flex cursor-pointer"
                      >
                        {reactIcons.eye}
                      </div>{" "}
                    </td> */}
                    <td>
                      <div className="text-center ">
                        {numberWithCommas(item.sales_amount)}
                      </div>{" "}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="text-white text-center py-4">
                  Not Available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="py-4 flex justify-end items-center">
        <Pagination
          count={Math.ceil(listData.count / take)}
          onChange={(e, page) => {
            handlePage(e, page);
            setPageNumber(page);
          }}
          page={pageNumber}
          hideNextButton={pageNumber >= Math.ceil(listData.count / take)}
          hidePrevButton={pageNumber <= 1}
          sx={{
            "& .MuiPaginationItem-root": {
              background: "transparent",
              color: "white",
              "&:focus": {
                background: "none",
                outline: "none",
                boxShadow: "none",
              },
            },
            "& .MuiPaginationItem-previousNext": {
              background:
                "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
              color: "white",
              "&:hover": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
              },
              "&:focus": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
                outline: "none",
                boxShadow: "none",
              },
            },
            "& .Mui-selected": {
              background:
                "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "50%",

              "&:focus": {
                background:
                  "linear-gradient(292deg, #730000 0%, #000000 75%, #000000 100%)",
                outline: "none",
                boxShadow: "none",
              },
            },
          }}
        />
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            // background:
            //   "linear-gradient(90deg, #730000 0%, #000000 75%, #000000 100%)",
            background: "#000000",
            blur: "100px",
            color: "white",
            borderRadius: "12px",
            border: "2px solid #FFffff60",
          },
        }}
      >
        <DialogTitle
          disableTypography
          sx={{
            fontSize: { xs: "20px", lg: "26px" },
            fontWeight: 600,
            textAlign: "center",
          }}
        >
          Sales Details
        </DialogTitle>
        <div
          onClick={handleClose}
          className="absolute right-4 top-4 text-xl cursor-pointer"
        >
          {reactIcons.close}
        </div>

        <DialogContent>
          {selectedItem && (
            <div className=" lg:grid grid-cols-1 justify-self-center w-full lg:grid-cols-2 space-y-4 lg:space-y-0 gap-8">
              <div className="w-full col-span-1 max-w-[370px] justify-self-center text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 border py-4  lg:p-4">
                <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
                  Self Business
                </div>

                <div className=" text-white grid grid-cols-2 gap-4">
                  <div className="text-[16px] lg:text-[20px] ">
                    <p>Target Left</p>
                    <span className="">
                      {numberWithCommas(targetLeft).replace("₹", "").trim()} INR
                    </span>
                  </div>
                  <div className="text-[16px] lg:text-[20px]">
                    <p>Total</p>
                    <span>
                      {numberWithCommas(TARGET).replace("₹", "").trim()} INR
                    </span>
                  </div>
                </div>
              </div>
              {userRank !== "VALIDATOR" && (
                <>
                  <div className="w-full max-w-[370px] justify-self-center text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 py-4  border lg:p-4">
                    <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
                      Direct Referral Business
                    </div>
                    <div className=" text-white grid grid-cols-2 gap-4">
                      <div className="text-[16px] lg:text-[20px]">
                        <p>Target Left</p>
                        <span>
                          {numberWithCommas(directTargetLeft)
                            .replace("₹", "")
                            .trim()}{" "}
                          INR
                        </span>
                      </div>
                      <div className="text-[16px] lg:text-[20px]">
                        <p>Total</p>
                        <span>
                          {numberWithCommas(DIRECT_TARGET)
                            .replace("₹", "")
                            .trim()}{" "}
                          INR
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-center items-center w-full">
                    <div className="w-full  max-w-[370px] text-center rounded-xl overflow-hidden shadow-lg bg-gradient-1 py-4  lg:p-4 border">
                      <div className="text-white font-bold text-[18px] lg:text-[22px] mb-2">
                        Team Business
                      </div>
                      <div className=" text-white grid grid-cols-2 gap-4">
                        <div className="text-[16px] lg:text-[20px]">
                          <p>Target Left</p>
                          <span>
                            {numberWithCommas(teamTargetLeft)
                              .replace("₹", "")
                              .trim()}{" "}
                            INR
                          </span>
                        </div>
                        <div className="text-[16px] lg:text-[20px]">
                          <p>Total</p>
                          <span>
                            {numberWithCommas(TEAM_TARGET)
                              .replace("₹", "")
                              .trim()}{" "}
                            INR
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
export default RemainingReferralTable;

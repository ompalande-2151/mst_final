import React, { useState } from "react";
import { Pagination } from "@mui/material";
import { Tooltip, tooltipClasses } from "@mui/material";
import { styled } from "@mui/material/styles";
import moment from "moment";
import InfoModal from "../modals/InfoModal";

const CustomTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    color: "white", // Tooltip text color
    background:
      "linear-gradient(292deg, #ff0000 0%, #000000 75%, #000000 100%)",
    fontSize: "16px",
    padding: "16px",
  },
});
const WithdrawTable = ({
  handleNavigate,
  headings,
  pageNumber,
  listData,
  handlePage,
  take,
  setPageNumber,
}) => {
  const [openInfo, setOpenInfo] = useState(false);
  const toolTipTitle =
    "Node ID indicates which validator node you own fractions of.";
  const ether = window?.ethers;
  const BigInt = window?.BigInt;
  return (
    <>
      <div className="overflow-x-auto custom-scroll opacity-[100%] duration-1000">
        <table className="text-xs leading-6 font-normal min-w-[1290px] w-full">
          <thead>
            <tr className="bg-gradient-red rounded-lg text-white">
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
                      {item === "Node ID" && (
                        <>
                          <CustomTooltip title={toolTipTitle}>
                            <span
                              className="ml-3 hidden lg:flex cursor-pointer text-center text-14 font-semibold text-white 
  w-[23px] h-[23px]  items-center justify-center 
  hover:bg-white hover:text-black hover:rounded-full transition-all duration-300"
                            >
                              !
                            </span>
                          </CustomTooltip>
                          <span
                            onClick={() => setOpenInfo(true)}
                            className="ml-3 cursor-pointer text-center text-14 font-semibold text-white 
  w-[23px] h-[23px] lg:hidden flex items-center justify-center 
  hover:bg-white hover:text-black hover:rounded-full transition-all duration-300"
                          >
                            !
                          </span>
                        </>
                      )}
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
                    className=" bg-[#181B1D] h-[42px] border-2 border-[#393939] text-white mb-2"
                    key={index}
                  >
                    <td>
                      <div className="text-center border-r border-white">
                        {(pageNumber - 1) * take + index + 1}
                      </div>
                    </td>
                    <td>
                      <div className="text-center border-r border-white">
                        {item?.validator_node_id == 9
                          ? 8
                          : item?.validator_node_id}
                      </div>
                    </td>
                    <td>
                      <div className="text-center border-r border-white">
                        {moment(item?.created_at).format("YYYY-MM-DD hh:mm A")}
                      </div>{" "}
                    </td>
                    {/* <td>
                      <div className="text-center border-r border-white">
                        {item?.email}
                      </div>{" "}
                    </td> */}
                    <td>
                      <div className="text-center border-r border-white">
                        <a
                          href={process.env.REACT_APP_RPC_URL + item?.hash}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-500"
                        >
                          {" "}
                          {item?.hash.slice(0, 6) +
                            "..." +
                            item?.hash.slice(62, 66)}
                        </a>
                      </div>{" "}
                    </td>
                    <td>
                      <span className="flex text-16 justify-center items-center cursor-pointer">
                        {ether.utils.formatEther(BigInt(item.amount))}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="text-white text-center py-4">
                  Report Not Available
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
                "linear-gradient(292deg, #ff0000 0%, #000000 75%, #000000 100%)",
              color: "white",
              "&:hover": {
                background:
                  "linear-gradient(292deg, #ff0000 0%, #000000 75%, #000000 100%)",
              },
              "&:focus": {
                background:
                  "linear-gradient(292deg, #ff0000 0%, #000000 75%, #000000 100%)",
                outline: "none",
                boxShadow: "none",
              },
            },
            "& .Mui-selected": {
              background:
                "linear-gradient(292deg, #ff0000 0%, #000000 75%, #000000 100%)",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "50%",

              "&:focus": {
                background:
                  "linear-gradient(292deg, #ff0000 0%, #000000 75%, #000000 100%)",
                outline: "none",
                boxShadow: "none",
              },
            },
          }}
        />
        {
          <InfoModal
            open={openInfo}
            setOpen={setOpenInfo}
            message={toolTipTitle}
          />
        }
      </div>
    </>
  );
};
export default WithdrawTable;

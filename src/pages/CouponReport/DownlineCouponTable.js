import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle, Pagination } from "@mui/material";
import { reactIcons } from "../../utils/icons";

const DownlineCouponTable = ({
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
              listData.data.map((item, index) => {
                return (
                  <tr
                    className="bg-[#181B1D] text-12 md:text-14 h-[42px] border-2 border-[#393939] text-white mb-2"
                    key={index}
                  >
                    <td>
                      <div className="text-center border-r border-white">
                        {(pageNumber - 1) * take + index + 1}
                      </div>
                    </td>

                    <td>
                      <div className="text-center border-r border-white">
                        {item?.code}
                      </div>
                    </td>

                    <td>
                      <div className="text-center  border-white">
                        <span
                          className={`px-2 py-1 rounded ${
                            item?.status === "Selected"
                              ? "bg-green-600"
                              : "bg-red-600"
                          }`}
                        >
                          {item?.status}
                        </span>
                      </div>
                    </td>

                    {/* <td>
                      <div className="text-center">
                        <button
                          onClick={() => handleOpen(item)}
                          className="text-blue-400 underline"
                        >
                          {reactIcons.eye}
                        </button>
                      </div>
                    </td> */}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={4} className="text-white text-center py-4">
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
          Details
        </DialogTitle>
        <div
          onClick={handleClose}
          className="absolute right-4 top-4 text-xl cursor-pointer"
        >
          {reactIcons.close}
        </div>

        <DialogContent>
          {selectedItem?.l1UserDetails?.length > 0 ? (
            <div className="space-y-4">
              {selectedItem.l1UserDetails.map((user, index) => (
                <div
                  key={index}
                  className="border p-4 rounded-lg bg-[#111] text-white"
                >
                  <p>
                    <strong>Name:</strong>{" "}
                    {user.firstname + " " + user.lastname}
                  </p>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Mobile:</strong> {user.mobile}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-white">No Downline Data</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
export default DownlineCouponTable;

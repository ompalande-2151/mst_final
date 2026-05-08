import React, { useCallback, useEffect, useRef, useState } from "react";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid"; // Import DataGrid
import moment from "moment";
import { LinearProgress } from "@mui/material";
import CustomNoRowsOverlay from "../../utils/styles";
import { reactIcons } from "../../utils/icons";
import UserConfiguration from "../../components/modals/UserConfiguration";
import RadioButtonGroup from "../../components/Forms/RadioButtonGroup";
import { getAuthReq, postAuthReq } from "../../utils/apiHandlers";
import { toast } from "react-toastify";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "../../redux/Slice/User/user";
import FranchiseCard from "./FranchiseCard";
import Spinner from "../../components/loaders/Spinner";
import { debounce } from "lodash";
import { getQueryString } from "../../utils/function";
import DownLineCount from "../../components/modals/DownLineCount";

const Franchise = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state?.user || {});
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openCount, setOpenCount] = useState(false);
  const [franchiseId, setFranchiseId] = useState("");
  const [countData, setCountData] = useState("");
  const [singleFranchise, setSingleFranchise] = useState({});
  const [selectedOption, setSelectedOption] = useState("25");
  const [filterby, setFilterBy] = useState("");
  const [filterbyPercent, setFilterByPercent] = useState("");
  const [selectedValue, setSelectedValue] = useState("");
  const [level, setLevet] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: Number(selectedOption)
  });
  const [searchText, setSearchText] = useState("");
  const [rowCountState, setRowCountState] = useState(0);
  const [rows, setRows] = useState([]);
  const [direction, setDirection] = useState(null);
  const prevPageRef = useRef(paginationModel.page);
  const [nextCursor, setNextCursor] = useState("");
  const [prevCursor, setPrevCursor] = useState("");

  const handleViewNew = (row) => {
    setFranchiseId(row?.id);
    setSingleFranchise(row);
    setOpen(true);
  };
  const columns = [
    {
      field: "id",
      headerName: "S.No.-Level",
      type: "number",
      headerAlign: "left",
      align: "left",
      width: 120,
      renderCell: (params) => {
        return (
          <div className="flex gap-2 items-center w-full">
            <span className="text-12">{params?.row?._id}</span>
            {userData?.meta?.referredAs === "PowerFranchiseNo" && (
              <GridActionsCellItem
                icon={reactIcons.gear}
                label="View"
                onClick={() => handleViewNew(params.row)}
                style={{ color: "white", fontSize: "16px" }}
              />
            )}
            {/* {userData?.uplineFranchiseCount >= 3 ? (
              ""
            ) : (
              <GridActionsCellItem
                icon={reactIcons.gear}
                label="View"
                onClick={() => handleViewNew(params.row)}
                style={{ color: "white", fontSize: "16px" }}
              />
            )} */}
            <span className="text-12">L[{params.row.level}]</span>
          </div>
        );
      }
    },
    {
      field: "distributor_id",
      headerName: "Rank",
      type: "string",
      flex: 2,
      renderCell: (params) => {
        const showTooltip = userData?.meta?.referredAs === "PowerFranchise";

        return (
          <div className="flex items-center w-full gap-1">
            {params?.row?.referredAs === "franchise" && (
              <span className="text-12 text-[#ffce1a] cursor-pointer">
                {reactIcons.starFill}
              </span>
            )}
            {params?.row?.referredAs === "power_franchise" && (
              <span className="text-12 text-[#28be3c] cursor-pointer">
                {reactIcons.starFill}
              </span>
            )}
            {filterbyPercent != "1" && filterbyPercent != "2" && (
              <>
                {params.row?.commissionPercentage > 20 ? (
                  <span className="text-12">
                    @
                    {params.row?.referredAs === "franchise"
                      ? params.row?.commissionPercentage + ".00"
                      : params.row?.referredAs === "power_franchise"
                      ? "5.00"
                      : "5.00"}
                    %
                  </span>
                ) : (
                  <span className="text-12">
                    {params.row?.referredAs === "power_franchise"
                      ? "Power Franchise"
                      : params.row?.commissionPercentage == null
                      ? "Validator"
                      : params.row?.commissionPercentage == 10
                      ? "Spartans"
                      : params.row?.commissionPercentage == 15
                      ? "Spider"
                      : params.row?.commissionPercentage == 20
                      ? "Avengers"
                      : ""}
                  </span>
                )}
              </>
            )}
            {filterbyPercent == "1" && (
              <span className="text-12">Warriors club</span>
            )}
            {filterbyPercent == "2" && (
              <span className="text-12">Legends club</span>
            )}
            {/* <span className="text-12">
              @
              {params?.row?.referredAs === "franchise"
                ? params?.row?.commissionPercentage
                : params.row.referredAs === "power_franchise"
                ? "5.00"
                : "5.00"}
              %
            </span> */}
            {showTooltip && (
              <>
                <span
                  className="text-12 text-[#dc2626] cursor-pointer"
                  data-tooltip-id={`my-tooltip-${params.row.id}`}
                >
                  {reactIcons.infoFill}
                </span>

                <ReactTooltip
                  id={`my-tooltip-${params?.row?.id}`}
                  place="top"
                  effect="solid"
                  variant="info"
                  className="bg-gradient-1 text-white"
                >
                  <div>
                    {/* <p className="text-white text-14 pb-2">
                      <strong>Name:</strong>{' '}
                      {params?.row?.firstname + '' + params?.row?.lastname}
                    </p> */}
                    <p className="text-white text-14 pb-2">
                      <strong>Email:</strong> {params?.row?.email}
                    </p>
                    <p className="text-white text-14">
                      <strong>Mobile:</strong> {params?.row?.mobile}
                    </p>
                  </div>
                </ReactTooltip>
              </>
            )}
          </div>
        );
      }
    },

    {
      field: "date",
      headerName: "Date",
      type: "string",
      flex: 3,
      renderCell: (params) =>
        params?.row ? moment(params?.row?.joinedAt).format("DD/MM/YYYY") : ""
    },
    {
      field: "name",
      headerName: "Name",
      type: "string",
      headerAlign: "left",
      align: "left",
      // width: 100,
      flex: 2,
      renderCell: (params) => {
        return (
          <div className="flex justify-between items-center w-full">
            <span className="text-12">
              {params?.row?.firstname + " " + params?.row?.lastname}
            </span>
          </div>
        );
      }
    },
    {
      field: "sponsor_id",
      headerName: "Sponsor ID",
      type: "string",
      headerAlign: "center",
      align: "center",
      flex: 2,
      renderCell: (params) => {
        return (
          <div className="flex items-center w-full gap-1 justify-center">
            [
            <span className="text-12 text-green-500 font-semibold cursor-pointer">
              {params?.row?.upline_referral_code}
            </span>
            ]
          </div>
        );
      }
    },
    {
      field: "purchase",
      headerName: "Purchase",
      type: "string",
      headerAlign: "center",
      align: "center",
      flex: 2,
      renderCell: (params) => {
        return (
          <div className="flex items-center w-full gap-1 justify-center">
            <span className="text-12 font-semibold cursor-pointer">
              {params?.row?.user_purchase}
            </span>
          </div>
        );
      }
    },
    // {
    //   field: "net_total_downline_profit",
    //   headerName: "Downline",
    //   type: "string",
    //   headerAlign: "center",
    //   align: "center",
    //   flex: 3,
    //   renderCell: (params) => {
    //     return (
    //       <div className="text-12 flex items-center w-full gap-1 justify-center">
    //         [
    //         <span className="text-12 text-[#22b9c5] font-semibold cursor-pointer">
    //           {params?.row?.referredUsersCount}
    //         </span>
    //         ] /{" "}
    //         {params.row?.net_total_downline_profit == 0
    //           ? 0
    //           : Number(params.row?.net_total_downline_profit).toFixed(2)}
    //         {/* {/ / 0 [₹ 1,000.00] /} */}
    //       </div>
    //     );
    //   }
    // },
    {
      field: "downline",
      headerName:
        userData?.meta?.referredAs == "PowerFranchise"
          ? "Downline"
          : "Downline Profit",
      type: "string",
      headerAlign: "center",
      align: "center",
      flex: 3,
      renderCell: (params) => {
        return (
          <div className="text-14 flex items-center w-full gap-1 justify-center">
            {/* [
            <span
              onClick={() => {
                getDownLineCount(params?.row?.id);
                setOpenCount(true);
              }}
              className="text-12 text-[#22b9c5] font-semibold cursor-pointer"
            >
              {reactIcons.eyeVisible}
            </span>
            ] / */}
            {userData?.meta?.referredAs == "PowerFranchise" && (
              <>
                [{" "}
                <span
                  onClick={() => {
                    getDownLineCount(params?.row?.id);
                    setOpenCount(true);
                  }}
                  className="text-14 text-[#22b9c5] font-semibold cursor-pointer"
                >
                  {reactIcons.eyeVisible}
                  {/* {params?.row?.referredUsersCount} */}
                </span>{" "}
                ] /{" "}
              </>
            )}
            {params?.row.net_total_downline_profit}
            {/* {/ / 0 [₹ 1,000.00] /} */}
          </div>
        );
      }
    },
    ...(userData?.meta?.referredAs === "PowerFranchise"
      ? [
          {
            field: "actions",
            headerName: "Log In",
            type: "actions",
            flex: 1,
            renderCell: (params) => {
              return (
                <div
                  className="flex items-center justify-center w-full gap-[2px] text-white cursor-pointer font-semibold"
                  onClick={() => handleLogin(params.row.id)}
                >
                  <span className="text-12">Login</span>
                  <span className="text-14 cursor-pointer">
                    {reactIcons.login}
                  </span>
                </div>
              );
            }
          }
        ]
      : [])
  ];
  const getSubAdminsData = async () => {
    setIsLoading(true);
    setRows([]);
    const params = {
      take: paginationModel.pageSize,
      search: searchText,
      level,
      referredAs: selectedValue === "levelNo" ? "" : selectedValue,
      isPurchased:
        filterby === "Purchased"
          ? true
          : filterby === "Unpurchased"
          ? false
          : "",
      commissionPercentage: filterbyPercent
    };

    if (direction) {
      params.cursor = direction === "next" ? nextCursor : prevCursor;
      params.direction = direction;
    }

    const query = getQueryString(params);
    const response = await getAuthReq(`/users/me/hierarchy?${query}`);
    const { status, data } = response;
    if (status) {
      setNextCursor(data?.nextCursor);
      setPrevCursor(data?.prevCursor);
      setIsLoading(false);
      setRowCountState(data.count);
      setRows(
        data?.data?.map((item, index) => {
          return {
            ...item,
            _id: Number(selectedOption) * paginationModel.page + index + 1
          };
        })
      );
    } else {
      setIsLoading(false);
      toast.error(data.message);
    }
  };

  const getDownLineCount = async (userId) => {
    setIsLoading(true);
    const response = await getAuthReq(
      `/referrals/total-downline-count?userId=${userId}`
    );
    const { status, data } = response;
    if (status) {
      setIsLoading(false);
      setCountData(data);
    } else {
      setIsLoading(false);
      toast.error(data.message);
    }
  };

  const debouncedFetchUsers = useCallback(debounce(getSubAdminsData, 800), [
    paginationModel,
    searchText,
    level,
    selectedValue,
    filterby,
    filterbyPercent
  ]);

  useEffect(() => {
    debouncedFetchUsers();
    return () => {
      debouncedFetchUsers.cancel();
    };
  }, [
    paginationModel,
    selectedOption,
    searchText,
    level,
    selectedValue,
    filterby,
    filterbyPercent
  ]); //

  const handleExportExcel = async () => {
    setIsLoading(true);
    const res = await getAuthReq("/users/me/hierarchy/csv");
    const { status, data } = res;
    if (status) {
      setIsLoading(false);
      toast.dismiss();
      toast.success(data?.message);
    } else {
      setIsLoading(false);
      toast.dismiss();
      toast.error(res.error.message);
    }
  };
  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);

  const handleLogin = async (id) => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const payload = {
        userId: id
      };
      const res = await postAuthReq("/auth/generate-jwt-token", payload);
      const { status, data } = res;
      if (status) {
        window?.open(
          `${process.env.REACT_APP_LOGIN_LINK}?accessToken=${data?.accessToken}`
        );
      } else {
        toast.error(res?.error?.message);
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
    setDirection(null);
    setNextCursor("");
    setPrevCursor("");
    prevPageRef.current = 0;
  }, [searchText, level, selectedValue, filterby]);

  return (
    <>
      {isLoading && <Spinner />}
      <div className="w-full mt-8 md:mt-6 data-grid">
        <div className="flex gap-2 justify-between mb-3 md:mb-6 items-center">
          <h4 className="cursor-pointer text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
            Rank Report
          </h4>{" "}
        </div>
        <FranchiseCard />
        <div className="flex gap-2 mt-3 md:mt-0 justify-end items-center w-full">
          <div className="relative md:w-[260px] w-[200px]">
            <input
              className="p-2 pl-3 pr-8 rounded-md border border-gray-300 focus:outline-none h-[40px] md:h-[45px]"
              type="text"
              value={searchText}
              placeholder="Search by Name & Email"
              onChange={(e) => {
                setSearchText(e.target.value);
              }}
            />
            <span className="absolute text-18 top-[calc(50%-9px)] right-3 text-gray-500">
              {reactIcons.search}
            </span>
          </div>
          {rows.length > 0 && (
            <button
              type="button"
              onClick={handleExportExcel}
              disabled={isLoading}
              className="w-1/2 md:w-[180px] h-[42px] md:h-[50px] hidden text-10 md:text-16 bg-[#730000] text-white p-[17px] md:p-3 rounded-md font-semibold  justify-center items-center gap-2"
            >
              {reactIcons.excell} Export to excel
            </button>
          )}
        </div>

        <div className="flex justify-between items-center mt-2 gap-2">
          <div className="hidden md:flex gap-3 items-center mt-3">
            <div className="flex items-center gap-2">
              <span className="text-white text-18">Show</span>
              <div className="form-select-custom w-24">
                <select
                  className="w-24 h-[35px] pt-[5px] text-16 border !border-[#EE0000] bg-transparent !text-white pr-10"
                  style={{ color: "white !important" }}
                  value={selectedOption}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedOption(val);
                    setPaginationModel((prev) => ({
                      ...prev,
                      page: 0,
                      pageSize: Number(val)
                    }));
                    setDirection(null);
                  }}
                >
                  <option className="bg-[#0F0F0F] text-white" value="25">
                    25
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="50">
                    50
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="100">
                    100
                  </option>
                </select>
                <span className="ay-center right-2 text-zinc-500 text-[28px] pointer-events-none">
                  {reactIcons.arrowDown}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white text-18">Filter</span>
              <div className="form-select-custom w-[170px]">
                <select
                  className="w-[170px] h-[35px] pt-[5px] text-16 border !border-[#EE0000] bg-transparent !text-white pr-10"
                  style={{ color: "white !important" }}
                  value={filterby}
                  onChange={(e) => {
                    setFilterBy(e.target.value);
                    setPaginationModel((prev) => ({ ...prev, page: 0 }));
                  }}
                >
                  <option className="bg-[#0F0F0F] text-white" value="">
                    All
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="Purchased">
                    Purchased
                  </option>
                  <option
                    className="bg-[#0F0F0F] text-white"
                    value="Unpurchased"
                  >
                    Unpurchased
                  </option>
                </select>
                <span className="ay-center right-2 text-zinc-500 text-[28px] pointer-events-none">
                  {reactIcons.arrowDown}
                </span>
              </div>
            </div>
            <div className=" flex items-center gap-2">
              <div className="form-select-custom w-[170px]">
                <select
                  className="w-[170px] h-[35px] pt-[5px] text-16 border !border-[#EE0000] bg-transparent !text-white pr-10"
                  style={{ color: "white !important" }}
                  value={filterbyPercent}
                  onChange={(e) => {
                    setFilterByPercent(e.target.value);
                    setPaginationModel((prev) => ({ ...prev, page: 0 }));
                  }}
                >
                  <option className="bg-[#0F0F0F] text-white" value="">
                    All User
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="5">
                    Validator
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="10">
                    Spartans
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="15">
                    Spider
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="20">
                    Avengers
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="1">
                    Warriors Club
                  </option>
                  <option className="bg-[#0F0F0F] text-white" value="2">
                    Legends Club
                  </option>
                  {/* <option className="bg-[#0F0F0F] text-white" value="21">
                    21% to 30%
                  </option> */}
                </select>
                <span className="ay-center right-2 text-zinc-500 text-[28px] pointer-events-none">
                  {reactIcons.arrowDown}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-end md:w-auto mt-2 md:mt-0">
            <RadioButtonGroup
              selectedValue={selectedValue}
              setSelectedValue={setSelectedValue}
              level={level}
              setLevet={setLevet}
            />
          </div>
        </div>
        <div className=" flex md:hidden mx-auto mt-3 w-full  justify-end  items-center gap-2">
          <span className="text-white text-18">Filter</span>
          <div className="flex flex-col gap-4 mt-2">
            <div className="form-select-custom w-[200px]">
              <select
                className="w-[200px] h-[35px] pt-[5px] text-16 border !border-[#EE0000] bg-transparent !text-white pr-10"
                style={{ color: "white !important" }}
                value={filterby}
                onChange={(e) => {
                  setFilterBy(e.target.value);
                  setPaginationModel((prev) => ({ ...prev, page: 0 }));
                }}
              >
                <option className="bg-[#0F0F0F] text-white" value="">
                  All
                </option>
                <option className="bg-[#0F0F0F] text-white" value="Purchased">
                  Purchased
                </option>
                <option className="bg-[#0F0F0F] text-white" value="Unpurchased">
                  Unpurchased
                </option>
              </select>
              <span className="ay-center right-2 text-zinc-500 text-[28px] pointer-events-none">
                {reactIcons.arrowDown}
              </span>
            </div>

            <div className="form-select-custom w-[200px]">
              <select
                className="w-[200px] h-[35px] pt-[5px] text-16 border !border-[#EE0000] bg-transparent !text-white pr-10"
                style={{ color: "white !important" }}
                value={filterbyPercent}
                onChange={(e) => {
                  setFilterByPercent(e.target.value);
                  setPaginationModel((prev) => ({ ...prev, page: 0 }));
                }}
              >
                <option className="bg-[#0F0F0F] text-white" value="">
                  All User
                </option>
                <option className="bg-[#0F0F0F] text-white" value="5">
                  Validator
                </option>
                <option className="bg-[#0F0F0F] text-white" value="10">
                  Spartans
                </option>
                <option className="bg-[#0F0F0F] text-white" value="15">
                  Spider
                </option>
                <option className="bg-[#0F0F0F] text-white" value="20">
                  Avengers
                </option>
                <option className="bg-[#0F0F0F] text-white" value="1">
                  Warriors Club
                </option>
                <option className="bg-[#0F0F0F] text-white" value="2">
                  Legends Club
                </option>
              </select>
              <span className="ay-center right-2 text-zinc-500 text-[28px] pointer-events-none">
                {reactIcons.arrowDown}
              </span>
            </div>
          </div>
        </div>

        <div className="">
          {(rows.length > 0 && (
            <div className="overflow-x-auto w-full mt-6 bg-gradient-1 !text-white">
              <div className="min-w-[900px] h-[600px]">
                <DataGrid
                  loading={isLoading}
                  rows={rows}
                  getEstimatedRowHeight={() => 52}
                  columns={columns}
                  rowCount={rowCountState}
                  pageSizeOptions={[Number(selectedOption)]}
                  paginationModel={paginationModel}
                  paginationMode="server"
                  onPaginationModelChange={(model) => {
                    setDirection(
                      model.page > prevPageRef.current ? "next" : "prev"
                    );
                    prevPageRef.current = model.page;
                    setPaginationModel(model);
                  }}
                  initialState={{
                    pagination: {
                      paginationModel: { pageSize: Number(selectedOption) }
                    }
                  }}
                  slots={{
                    loadingOverlay: LinearProgress,
                    noRowsOverlay: CustomNoRowsOverlay
                  }}
                  disableColumnMenu
                  disableRowSelectionOnClick
                  sx={{
                    "& .MuiDataGrid-cellContent": { color: "white !important" },
                    "& .MuiDataGrid-cell": { color: "white !important" },
                    "& .MuiDataGrid-columnHeaderTitle": {
                      color: "white !important"
                    },
                    "& .MuiDataGrid-footerCell": { color: "white !important" },
                    "& .MuiPaginationItem-root": { color: "white !important" },
                    "& .MuiTypography-root": { color: "white !important" },
                    "& .MuiTablePagination-root": { color: "white !important" },
                    "& .MuiTablePagination-displayedRows": {
                      color: "white !important"
                    },
                    "& .MuiSelect-select": { color: "white !important" },
                    "& .MuiSvgIcon-root": { color: "white !important" },
                    "& .MuiDataGrid-root": { border: "none" }
                  }}
                />
              </div>
            </div>
          )) || (
            <p className="font-semibold text-center text-white mt-6">
              Ranks are not Available
            </p>
          )}
        </div>
      </div>
      {open && (
        <UserConfiguration
          open={open}
          handleClose={() => {
            setOpen(false);
            getSubAdminsData();
          }}
          franchiseId={franchiseId}
          singleFranchise={singleFranchise}
        />
      )}

      {openCount && (
        <DownLineCount
          open={openCount}
          setOpen={setOpenCount}
          countData={countData}
          isLoading={isLoading}
          // type
        />
      )}
    </>
  );
};

export default Franchise;

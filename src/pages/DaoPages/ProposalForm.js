import { toast } from "react-toastify";
import { reactIcons } from "../../utils/icons";
import React, { useEffect, useRef, useState } from "react";
import Editor from "../../components/Forms/Editor";
import {
  daoDeleteReq,
  daoGetReq,
  daoPatchReq,
  daoPostReq
} from "../../utils/apiHandlers";
import Spinner from "../../components/loaders/Spinner";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArgumentInput,
  DynamicArrayInput,
  validateInputByType
} from "../../utils/constants";
import {
  getContract,
  encodeFunctionData,
  parseEther,
  BaseError,
  ContractFunctionRevertedError,
  formatEther
} from "viem";
import govtoken from "./abi/govtoken.json";
import bscgovernorAbi from "./abi/bscgovernor.json";
import { contractAddress } from "../../utils/env";
import { useAccount, useConnectorClient, usePublicClient } from "wagmi";
import { waitForTransactionReceipt, writeContract } from "viem/actions";
import Loader from "../../components/loaders/Loader";
import { handleBlockChainError } from "../../components/handleBlockChainError";

const ProposalForm = () => {
  const fileInputRef = useRef();
  const navigate = useNavigate();
  const { draftID } = useParams();
  const { address } = useAccount();
  const publicClient = usePublicClient();
  const [formErr, setFormErr] = useState({});
  const [threshold, setThreshold] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [customForms, setCustomForms] = useState([]);
  const { data: walletClient } = useConnectorClient();
  const [votingPower, setVotingPower] = useState("0");
  const [activeForm, setActiveForm] = useState("first");
  const [isLoadingPublish, setIsLoadingPublish] = useState(false);
  const daoWalletAddress = localStorage.getItem("daoWalletAddress");
  const [proposalText, setProposalText] = useState({
    title: "",
    description: ""
  });

  const bscContract = getContract({
    address: contractAddress?.GOVERNOR_ADDR,
    abi: bscgovernorAbi,
    client: publicClient
  });

  useEffect(() => {
    if (draftID) {
      getSingleDraft(draftID);
    }
  }, [draftID]);

  useEffect(() => {
    const fetchThreshold = async () => {
      try {
        const value = await bscContract.read.proposalThreshold();
        setThreshold(value);
      } catch (error) {
        console.error("Error fetching proposal threshold:", error);
      }
    };
    fetchThreshold();
  }, []);

  useEffect(() => {
    fetchVotingPower();
  }, [walletClient, contractAddress?.GOV_TOKEN_ADDR]);

  const handleEmptyAllFields = () => {
    setProposalText({
      title: "",
      description: ""
    });
    setActiveForm("first");
    setCustomForms([]);
    setFormErr({});
  };

  const fetchVotingPower = async () => {
    try {
      const userAddress = walletClient.account?.address;
      if (!userAddress) return;
      const votes = await publicClient.readContract({
        address: contractAddress?.GOV_TOKEN_ADDR,
        abi: govtoken,
        functionName: "getVotes",
        args: [userAddress]
      });
      setVotingPower(votes);
    } catch (error) {
      console.error("Error fetching voting power:", error);
    }
  };

  const getSingleDraft = async (draftId) => {
    try {
      setIsLoading(true);
      const res = await daoGetReq(`/proposal/draft/${draftId}`);
      const { status, data } = res;
      if (status) {
        const singleDraft = JSON.parse(data?.data?.data);
        setProposalText({
          ...proposalText,
          title: singleDraft?.title,
          description: singleDraft?.description
        });
        setCustomForms(singleDraft?.proposal);
      } else {
        console.log(data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCustomForm = () => {
    if (proposalText?.title) {
      if (proposalText?.description) {
        const newForm = {
          id: Date.now(),
          contractAddress:
            contractAddress?.GOV_HUB_ADDR ||
            "0x0000000000000000000000000000000000001007",
          value: 0,
          sendNativeToken: false
        };
        setCustomForms([...customForms, newForm]);
        setActiveForm(newForm.id);
      } else {
        setFormErr((prev) => ({
          ...prev,
          description: "Please enter description"
        }));
      }
    } else {
      setFormErr((prev) => ({
        ...prev,
        title: "Please enter title"
      }));
    }
  };

  const handleClearCustomForm = (id) => {
    setCustomForms(customForms.filter((form) => form.id !== id));
    // setActiveForm("first");
  };

  const handleFileChange = (e, id) => {
    handleInputChange(e, id, "abiFile");
  };

  const handleInputChange = (e, id, field) => {
    const value = field === "abiFile" ? e.target.files[0] : e.target.value;
    const updatedForms = customForms.map((form) => {
      if (form.id !== id) return form;
      const updatedForm = { ...form, [field]: value };
      if (field === "contractAddress") {
        if (value.length !== 42) {
          updatedForm.contractAddressError = "Please enter valid address";
        }
        if (!value.startsWith("0x")) {
          updatedForm.contractAddressError = "Address always start from 0x";
        }
        if (value.startsWith("0x") && value.length == 42) {
          updatedForm.contractAddressError = "";
        }
      }
      if (field === "abiFile") {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const jsonAbi = JSON.parse(event.target.result);
            if (!Array.isArray(jsonAbi)) {
              updatedForm.abiError = "ABI must be a valid array.";
              setCustomForms((prevForms) =>
                prevForms.map((f) => (f.id === id ? updatedForm : f))
              );
              return;
            }
            const functions = jsonAbi.filter(
              (item) =>
                item.type === "function" &&
                item?.stateMutability != "view" &&
                item.name
            );
            if (functions.length === 0) {
              updatedForm.abiError =
                "ABI must contain at least one named function.";
              setCustomForms((prevForms) =>
                prevForms.map((f) => (f.id === id ? updatedForm : f))
              );
              return;
            }
            updatedForm.methods = functions;
            updatedForm.jsonAbi = jsonAbi;
            updatedForm.abiError = null;
            setCustomForms((prevForms) =>
              prevForms.map((f) => (f.id === id ? updatedForm : f))
            );
          } catch (error) {
            updatedForm.abiError = error.message;

            setCustomForms((prevForms) =>
              prevForms.map((f) => (f.id === id ? updatedForm : f))
            );
          }
        };
        reader.readAsText(value);
      }
      return updatedForm;
    });
    if (field !== "abiFile") {
      setCustomForms(updatedForms);
    }
  };

  const handleRemoveAbiFile = (id) => {
    const updatedForms = customForms.map((form) => {
      if (form.id === id) {
        return {
          ...form,
          abiFile: null,
          methods: [],
          jsonAbi: [],
          method: null,
          abiError: null
        };
      }
      return form;
    });
    setCustomForms(updatedForms);
  };

  const handleDraftSave = async () => {
    setIsLoading(true);
    // e.preventDefault();
    const payLoad = {
      address: daoWalletAddress,
      data: JSON.stringify({
        title: proposalText?.title,
        description: proposalText?.description,
        proposal: customForms || []
      })
    };
    try {
      const res = await daoPostReq("/proposal/draft", payLoad);
      const { status } = res;
      if (status) {
        setProposalText({
          title: "",
          description: ""
        });
        setActiveForm("first");
        setCustomForms([]);
        setFormErr({});
        toast.success("Draft saved successfully.");
      } else {
        toast.error(res?.error?.message);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditDraftSave = async () => {
    setIsLoading(true);
    // e.preventDefault();
    const payLoad = {
      draftId: draftID,
      isProposed: false,
      data: JSON.stringify({
        title: proposalText?.title,
        description: proposalText?.description,
        proposal: customForms || []
      })
    };
    try {
      const res = await daoPatchReq("/proposal/draft", payLoad);
      const { status } = res;
      if (status) {
        toast.success("Draft updated successfully.");
        handleEmptyAllFields();
      } else {
        toast.error(res?.error?.message);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletDraft = async (id) => {
    if (isLoading) return;
    try {
      setIsLoading(true);
      const res = await daoDeleteReq(`/proposal/draft?draftId=${id}`);
      const { status, data } = res;

      if (status) {
        handleEmptyAllFields();
        navigate("/portal/dao/proposal-form");
        toast.success("Proposal deleted from drafts");
      } else {
        toast.error(res?.error?.message);
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleNativeToken = (formId) => {
    setCustomForms((prevForms) =>
      prevForms.map((f) =>
        f.id === formId ? { ...f, sendNativeToken: !f.sendNativeToken } : f
      )
    );
  };

  const getResultWithSignatures = (customForms) => {
    return customForms.map(({ method, jsonAbi, contractAddress, value }) => {
      const { selectedMethodName, selectedMethodInputs } = method;
      const args = selectedMethodInputs.map(({ value }) => value);
      const signature = `${selectedMethodName}(${selectedMethodInputs
        .map((i) => i.internalType)
        .join(",")})`;
      const params = selectedMethodInputs.map(({ name, value }) => ({
        name,
        value
      }));

      let calldata = null;
      try {
        calldata = encodeFunctionData({
          abi: jsonAbi,
          functionName: selectedMethodName,
          args
        });
      } catch (error) {
        toast.error(
          `Failed to encode calldata for ${selectedMethodName}`,
          error
        );
      }
      return {
        target: contractAddress,
        value,
        calldata,
        method: selectedMethodName,
        signature,
        params
      };
    });
  };

  const handlePublish = async () => {
    const resultWithSignatures = getResultWithSignatures(customForms);
    const validActions = resultWithSignatures.filter(
      (a) => a.calldata !== null
    );
    if (validActions.length === 0) {
      toast.error("No valid actions to propose.");
      return;
    }
    const targets = validActions.map((a) => a.target);
    // const signatures = validActions.map((a) => a.signatures);
    const values = validActions.map((a) => {
      try {
        return parseEther(String(a.value || "0"));
      } catch (e) {
        toast.error(`Failed to parse value to ether: ${a.value}`);
        return 0n;
      }
    });
    const calldatas = validActions.map((a) => a.calldata);
    const description = JSON.stringify({
      title: proposalText?.title,
      description: proposalText?.description
    });
    const payLoadData = {
      userAddress: daoWalletAddress,
      description: description,
      actions: validActions
    };
    try {
      setIsLoadingPublish(true);
      if (votingPower < threshold) {
        toast.dismiss();
        toast.error(
          `A minimum voting power of ${Number(formatEther(threshold)).toFixed(
            4
          )} is required.`
        );
        return;
      }
      const { request } = await publicClient.simulateContract({
        account: address,
        address: contractAddress?.GOVERNOR_ADDR,
        abi: bscgovernorAbi,
        functionName: "propose",
        args: [targets, values, calldatas, description]
      });
      if (request) {
        const res = await daoPostReq("/proposal", payLoadData);
        const { status, data } = res;
        if (status) {
          const txHash = await writeContract(walletClient, request);
          const receipt = await waitForTransactionReceipt(walletClient, {
            hash: txHash
          });
          if (receipt.status === "success") {
            toast.success("Proposal Created successfully!");
            handleEmptyAllFields();
            if (!draftID) {
              navigate("/portal/dao/proposal-form");
            }
            if (draftID) {
              const res = await daoDeleteReq(
                `/proposal/draft?draftId=${draftID}`
              );
              const { status } = res;
              if (status) {
                navigate("/portal/dao/proposal-form");
              }
            }
          } else {
            toast.error("Proposal transaction failed.");
          }
        } else {
          toast.error("Failed, try again");
        }
      }
    } catch (error) {
      handleBlockChainError(error, "Error in proposal creation");
    } finally {
      setIsLoadingPublish(false);
    }
  };

  return (
    <>
      {isLoading && <Spinner />}
      <div className="w-full border-b border-red-600 pb-3 flex justify-between items-center flex-wrap">
        <div className="flex gap-2  md:mb-0">
          <button
            onClick={() => {
              navigate(-1);
            }}
            className="w-10 h-10 flex-center text-white bg-common rounded-full text-3xl hidden lg:flex"
          >
            {reactIcons.arrowleft}
          </button>{" "}
          <button
            onClick={() => navigate("/portal/dao/proposal-list")}
            className="button-gradient-bg border border-red-600 text-white px-4 h-10 rounded-full text-sm font-medium shadow"
          >
            📝 Proposal
          </button>
        </div>
        <div className="flex gap-2  md:mb-0">
          <button
            onClick={() => navigate("/portal/dao/proposal-draft-list")}
            className="button-gradient-bg flex gap-1 border border-red-600 items-center text-white px-4 h-10 rounded-full text-sm font-medium shadow"
          >
            <img
              loading="lazy"
              src="/text-2.png"
              className="md:w-4 md:h-4 w-3  h-3"
            />{" "}
            Draft
          </button>
        </div>
      </div>
      <div className="mt-10 max-w-5xl mx-auto border border-red-600 rounded-md">
        <div className="flex items-center text-white px-4 py-2 border-b border-red-600 gap-4 text-sm">
          {draftID && (
            <button
              onClick={() => {
                handleDeletDraft(draftID);
              }}
              className="flex gap-1"
            >
              <img
                loading="lazy"
                src="/text-5.png"
                className="md:w-5 md:h-5 w-4  h-4"
              />
              Delete
            </button>
          )}
        </div>

        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3  md:border-r md:border-red-600 p-4">
            <ol className="space-y-4">
              <li
                onClick={() => setActiveForm("first")}
                className="flex items-center gap-3"
              >
                <span
                  className={`mt-2 w-2 h-2 rounded-full hidden ${
                    !proposalText?.title || !proposalText?.description
                      ? "bg-red-600"
                      : "bg-transparent"
                  } md:inline-block`}
                />
                <button
                  className={`flex-1 w-full ${
                    activeForm == "first"
                      ? "button-gradient-bg"
                      : "bg-transparent"
                  }  flex items-center gap-3 px-4 py-3 rounded-md border border-red-600`}
                >
                  📝
                  <div className="text-left text-sm">
                    <p className="font-semibold text-white leading-tight">
                      Proposal text
                    </p>
                  </div>
                </button>
              </li>
              {customForms.map((form, i) => {
                const hasEmptyInputs =
                  form?.method?.selectedMethodInputs?.some((input) => {
                    if (
                      input.type === "address[]" ||
                      input.type === "uint256[]" ||
                      input.type === "bytes[]" ||
                      input.type === "bytes32[]" ||
                      input.type === "uint8[]"
                    ) {
                      return (
                        !Array.isArray(input.value) ||
                        input.value.length === 0 ||
                        input.value.some((val) => !val)
                      );
                    }
                    return !input.value;
                  }) ||
                  !form.contractAddress ||
                  !form.abiFile ||
                  !form.method ||
                  (!form.value && form.sendNativeToken);
                return (
                  <li
                    onClick={() => setActiveForm(form.id)}
                    key={form.id}
                    className="flex items-center gap-3"
                  >
                    <span
                      className={`mt-2 w-2 h-2 rounded-full hidden ${
                        hasEmptyInputs ? "bg-red-600" : "bg-transparent"
                      } md:inline-block`}
                    />
                    <button
                      className={`flex-1 w-full ${
                        activeForm == form.id
                          ? "button-gradient-bg"
                          : "bg-transparent"
                      }  flex items-center gap-3 px-4 py-3 rounded-md border border-red-600`}
                    >
                      <img
                        loading="lazy"
                        src="/text-1.png"
                        alt="custom"
                        className="w-6 h-6"
                      />
                      <div className="text-left text-sm">
                        <p className="font-semibold text-white leading-tight">
                          Custom #{i + 1}
                        </p>
                        <p className="text-xs text-white leading-tight">
                          {form?.contractAddress &&
                            form?.contractAddress.slice(0, 6) +
                              "..." +
                              form?.contractAddress.slice(38, 42)}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
              <li
                onClick={handleAddCustomForm}
                className="flex items-center gap-3"
              >
                <span className="mt-2 w-2 h-2 rounded-full hidden  bg-transparent md:inline-block" />
                <button className="flex-1 w-full bg-black flex items-center gap-3 px-4 py-4 rounded-md border border-red-600">
                  <div className="text-left text-sm">
                    <p className="font-semibold text-white leading-tight">
                      + Add Action
                    </p>
                  </div>
                </button>
              </li>
            </ol>
          </div>

          <div className="md:w-2/3 p-0 md:p-4">
            {activeForm === "first" ? (
              <div className="w-full max-w-2xl bg-transparent  rounded-md p-4 space-y-5">
                <div>
                  <label className="text-sm font-semibold text-white mb-1 block">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={proposalText?.title}
                    onChange={(e) => {
                      setProposalText({
                        ...proposalText,
                        title: e.target.value
                      });
                      setFormErr((prev) => ({
                        ...prev,
                        title: ""
                      }));
                    }}
                    placeholder="Enter Name"
                    className="w-full px-4 py-2 rounded-md bg-transparent border border-white text-white placeholder:text-gray-400 focus:outline-none focus:border-white"
                  />
                  {formErr?.title && (
                    <div className="text-red-600">{formErr?.title}</div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-semibold text-white mb-1 block">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <Editor
                    quillValue={proposalText.description}
                    handleChangeQuill={(e) => {
                      setProposalText((prev) => ({
                        ...prev,
                        description: e
                      }));
                      setFormErr((prev) => ({
                        ...prev,
                        description: ""
                      }));
                    }}
                  />
                  {formErr?.description && (
                    <div className="text-red-600">{formErr?.description}</div>
                  )}
                </div>
              </div>
            ) : (
              customForms
                .filter((forms) => forms.id === activeForm)
                .map((form) => (
                  <React.Fragment key={form.id}>
                    <div className="flex justify-between items-center text-sm border-b px-4 md:px-0 border-red-600 pb-2 mb-4">
                      <p className="font-medium">Action #{form.id}</p>
                      <button
                        className=" flex gap-1 items-center  hover:underline"
                        onClick={() => {
                          handleClearCustomForm(form.id);
                          setActiveForm("first");
                        }}
                      >
                        <span className="text-18 text-red-600">
                          {reactIcons?.close}
                        </span>{" "}
                        <span className="text-12 text-white">Clear Action</span>
                      </button>
                    </div>
                    <div className="p-4 md:p-6 rounded-md space-y-6 text-white">
                      <div>
                        <label className="block text-sm mb-2">
                          Target contract address
                        </label>
                        <input
                          type="text"
                          placeholder="Enter contract address"
                          value={form.contractAddress}
                          readOnly
                          onChange={(e) =>
                            handleInputChange(e, form.id, "contractAddress")
                          }
                          className={`w-full px-4 py-2 rounded-md !bg-transparent border ${
                            form.contractAddressError
                              ? "border-red-500"
                              : "border-white"
                          } text-white placeholder:text-gray-400`}
                        />
                        {form?.contractAddressError && (
                          <div className="text-red-600">
                            {form?.contractAddressError}
                          </div>
                        )}
                      </div>{" "}
                      {form?.contractAddress && !form?.contractAddressError && (
                        <div>
                          <label className="block text-sm mb-1">
                            Upload yours ABI
                          </label>
                          <input
                            type="file"
                            accept=".json,.abi"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={(e) => handleFileChange(e, form.id)}
                          />
                          <div
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full border border-white bg-transparent rounded-md p-6 text-center text-gray-300 cursor-pointer hover:bg-white/5 transition"
                          >
                            <div className="flex flex-col items-center justify-center gap-2">
                              <span className="text-24">
                                {reactIcons?.jsonfile}
                              </span>
                              <p className="font-semibold text-white">
                                Upload your ABI file
                              </p>
                              <p className="text-xs">
                                or click to your files or{" "}
                                <span className="underline text-blue-400">
                                  Browse
                                </span>
                              </p>
                            </div>
                          </div>
                          {form?.abiError && (
                            <div className="text-red-600">{form?.abiError}</div>
                          )}
                        </div>
                      )}
                      {form?.abiFile &&
                        Object.keys(form.abiFile).length > 0 && (
                          <div className="flex items-center justify-between w-full  px-4 py-2 rounded-lg bg-black border border-gray-600">
                            <div className="flex items-center gap-2">
                              <span className="text-green-500 text-sm">
                                {reactIcons?.badgeCheck}
                              </span>
                              <span className="text-white text-sm truncate">
                                {form?.abiFile?.name}
                              </span>
                            </div>
                            <button
                              onClick={() => handleRemoveAbiFile(form.id)}
                            >
                              <span className="text-red-500 text-sm">
                                {reactIcons?.delete}
                              </span>
                            </button>
                          </div>
                        )}
                      {form?.methods && form?.methods.length > 0 && (
                        <div className="relative w-full">
                          <label className="block text-sm mb-2 text-white">
                            Contract method
                          </label>
                          <select
                            value={form.method?.selectedMethodName || ""}
                            onChange={(e) => {
                              const selectedName = e.target.value;
                              const selectedMethod = form.methods.find(
                                (m) => m.name === selectedName
                              );
                              const payload = {
                                selectedMethodName: selectedMethod?.name || "",
                                selectedMethodInputs: (
                                  selectedMethod?.inputs || []
                                ).map((input) => ({
                                  ...input,
                                  value:
                                    input.type === "address[]" ||
                                    input.type === "uint256[]" ||
                                    input.type === "bytes[]" ||
                                    input.type === "bytes32[]" ||
                                    input.type === "uint8[]"
                                      ? [""]
                                      : ""
                                }))
                              };
                              handleInputChange(
                                { target: { value: payload } },
                                form.id,
                                "method"
                              );
                            }}
                            className="appearance-none w-full px-4 py-2 rounded-md bg-transparent border border-white text-white pr-10"
                          >
                            <option hidden className="text-black" value="">
                              Select the contract method...
                            </option>

                            {form?.methods &&
                              form?.methods.map((subItem, subIndex) => (
                                <option
                                  key={subIndex}
                                  className="text-black"
                                  value={subItem.name}
                                >
                                  {subItem.name}
                                </option>
                              ))}
                          </select>
                          <div className="pointer-events-none top-6 absolute inset-y-0 right-3 flex items-center text-white">
                            ▼
                          </div>
                        </div>
                      )}
                      <div className=" rounded-md w-full mx-auto text-white">
                        {form?.method && (
                          <>
                            <h2 className="text-lg text-white font-semibold mb-2">
                              Calldatas
                            </h2>
                            <p className="text-sm text-white mb-4">
                              The date for the function argument you wish to
                              sent when the action executes
                            </p>
                          </>
                        )}
                        {form.method?.selectedMethodInputs?.map(
                          (inputItem, inputIndex) => {
                            const inputValue = inputItem.value;
                            const handleUpdate = (newValue) => {
                              const updatedForms = [...customForms];
                              const formToUpdate = updatedForms.find(
                                (f) => f.id === form.id
                              );
                              if (!formToUpdate) return;
                              const input =
                                formToUpdate.method.selectedMethodInputs[
                                  inputIndex
                                ];
                              input.value = newValue;
                              input.error = !validateInputByType(
                                input.type,
                                newValue
                              );
                              setCustomForms(updatedForms);
                            };
                            return (
                              <React.Fragment key={`-${inputIndex}`}>
                                {inputItem.type === "address[]" ||
                                inputItem.type === "uint256[]" ||
                                inputItem.type === "bytes[]" ||
                                inputItem.type === "bytes32[]" ||
                                inputItem.type === "uint8[]" ? (
                                  <DynamicArrayInput
                                    title={inputItem.name}
                                    values={inputValue}
                                    onChange={handleUpdate}
                                    placeholder={inputItem?.type}
                                  />
                                ) : (
                                  <ArgumentInput
                                    label={inputItem.name}
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) =>
                                      handleUpdate(e.target.value)
                                    }
                                    placeholder={inputItem?.type}
                                    error={inputItem?.error}
                                  />
                                )}
                              </React.Fragment>
                            );
                          }
                        )}
                        {form.method?.selectedMethodInputs && (
                          <div className="flex items-center gap-2 mt-4">
                            <span className="text-sm text-gray-300">
                              Also send MSTC Token to the target address?{" "}
                              <span className="text-gray-400">
                                (this is not common)
                              </span>
                            </span>
                            <button
                              onClick={() => handleToggleNativeToken(form.id)}
                              className={`w-10 h-5 rounded-full transition-colors duration-300 
          ${
            form.sendNativeToken ? "bg-blue-600" : "bg-gray-500"
          } relative focus:outline-none`}
                            >
                              <span
                                className={`absolute top-[2px] left-[2px] w-4 h-4 rounded-full bg-white transition-transform duration-300 transform 
            ${form.sendNativeToken ? "translate-x-5" : "translate-x-0"}`}
                              />
                            </button>
                          </div>
                        )}
                        {form.sendNativeToken &&
                          form.method?.selectedMethodInputs && (
                            <div
                              className={`transition-all duration-300 ease-in-out overflow-hidden transform ${
                                form.sendNativeToken
                                  ? "opacity-100 max-h-[500px] translate-y-0"
                                  : "opacity-0 max-h-0 -translate-y-2 pointer-events-none"
                              }`}
                            >
                              <div className="my-4">
                                <label className="block text-red-600 font-semibold mb-1 bg-red-100 px-2 py-1 rounded text-sm w-fit">
                                  Value
                                </label>
                                <input
                                  type="number"
                                  value={form.value}
                                  onChange={(e) =>
                                    handleInputChange(e, form.id, "value")
                                  }
                                  className="w-full px-4 py-2 rounded-md bg-transparent border border-white text-white placeholder:text-gray-400"
                                />
                              </div>
                            </div>
                          )}
                      </div>
                    </div>
                  </React.Fragment>
                ))
            )}
            <div className="flex gap-2 justify-end">
              <button
                type="submit"
                onClick={() => {
                  if (draftID) {
                    handleEditDraftSave();
                  } else {
                    handleDraftSave();
                  }
                }}
                disabled={
                  !proposalText?.title ||
                  !proposalText?.description ||
                  isLoadingPublish ||
                  isLoading
                }
                className={`button-white ${
                  !proposalText?.title || !proposalText?.description
                    ? "cursor-not-allowed"
                    : "cursor-pointer"
                } border border-red-600 px-6 py-2 rounded-md bg-white text-red-600 hover:opacity-90`}
              >
                {isLoading ? <Loader /> : "Save Draft"}
              </button>{" "}
              <button
                onClick={handlePublish}
                disabled={
                  !proposalText?.title ||
                  !proposalText?.description ||
                  customForms.length == 0 ||
                  isLoadingPublish
                }
                type="submit"
                className={`button-gradient-bg ${
                  !proposalText?.title ||
                  !proposalText?.description ||
                  customForms.length == 0
                    ? "cursor-not-allowed"
                    : "cursor-pointer"
                } border border-red-600 px-6 py-2 rounded-md text-white hover:opacity-90`}
              >
                {isLoadingPublish ? <Loader /> : "Publish"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProposalForm;

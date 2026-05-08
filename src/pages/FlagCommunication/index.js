import { debounce } from "lodash";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { reactIcons } from "../../utils/icons";
import { getAuthReq, postAuthReq } from "../../utils/apiHandlers";
import moment from "moment";
import Spinner from "../../components/loaders/Spinner";
// import { socialConnect } from "../../utils/constants";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { getAuthReq } from "../../utils/apiHandlers";
// import Cookies from "js-cookie";

const FlagCommunication = () => {
  //   const { userData } = useSelector((state) => state?.user || {});
  //   const navigate = useNavigate();

  const navigate = useNavigate();
  const { flagId } = useParams();
  const [uploadedImages, setUploadedImages] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle message send
  const handleSend = async () => {
    if (!inputValue.trim()) {
      toast.error("Please enter message");
    }

    const newMessage = {
      flagId: flagId,
      sentBy: "User",
      message: inputValue,
      attachments: uploadedImages.map((img) => ({
        file: img.name,
        fileType: img?.fileType
      }))
    };

    try {
      setIsLoading(true);
      const res = await postAuthReq(
        "/grievance-stats/communication",
        newMessage
      );
      const { status } = res;
      if (status) {
        toast.success("Message sent successfully");
        setUploadedImages([]);
        setInputValue("");
        getFlagCommunicatioData();
      } else {
        toast.error(res?.error?.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Error while saving QR Image"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileAttach = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    if (files.length > 10) {
      toast.error("You can select maximum 10 images only");
      e.target.value = "";
      return;
    }
    setIsLoading(true);
    try {
      for (let file of files) {
        console.log(file?.type, "files type");
        const formData = new FormData();
        formData.append("file", file);
        const res = await postAuthReq("/upload", formData);
        const { status, data, error } = res;
        if (status) {
          setUploadedImages((prev) => [
            ...prev,
            {
              name: data?.url.split("/").pop(),
              url: data?.url,
              fileType: data?.meta?.mimetype
            }
          ]);
        } else if (error) {
          Array.isArray(error.message)
            ? error.message.forEach((msg) => toast.error(msg))
            : toast.error(error.message);
        }
      }
    } catch (err) {
      console.error(err);
      toast.error("Error uploading images");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveImage = (index) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const getFlagCommunicatioData = async () => {
    setIsLoading(false);
    try {
      const response = await getAuthReq(
        `/grievance-stats/communication/${flagId}?sort=asc`
      );
      const { status, data } = response;
      if (status) {
        setMessages(data?.data);
      } else {
        toast.error(data?.message || "Failed to fetch data.");
      }
    } catch (error) {
      console.error(error);
      if (error) {
        toast.error(error?.response.data.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetchCommunication = useCallback(
    debounce(() => getFlagCommunicatioData(), 500),
    []
  );

  useEffect(() => {
    debouncedFetchCommunication();
    const interval = setInterval(() => {
      debouncedFetchCommunication();
    }, 30000);
    return () => {
      clearInterval(interval);
      debouncedFetchCommunication.cancel();
    };
  }, [debouncedFetchCommunication]);

  return (
    <>
      {isLoading && <Spinner />}
      <div className="h-[100%] w-full  pb-10">
        <div className="flex items-center justify-between mb-3 md:mb-8">
          <h4 className="text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
            Flag Communication
          </h4>
        </div>
        {/* 4B464680 */}
        {/* 6c111180 */}
        <div
          className="flex flex-col bg-[#6c111180] mx-auto rounded-2xl h-[550px] md:h-[600px] xxl:h-[700px] shadow-md p-2 md:p-4 border border-[#ffffff40]"
          style={{ maxWidth: "600px" }}
        >
          <h2 className="text-lg font-semibold mb-3 text-white text-center border-b border-gray-400 pb-2">
            Flag Communication
          </h2>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-2">
            {messages.map((msg, i) => (
              <div key={i}>
                <div
                  className={`flex mt-3 ${
                    msg.sentBy === "User" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`px-3 md:px-4 py-2 rounded-2xl max-w-[75%] break-words ${
                      msg.sentBy === "User"
                        ? "bg-[#730000] text-white rounded-br-none"
                        : "bg-[#181b1d] text-white rounded-bl-none"
                    }`}
                  >
                    {/* Attachments */}
                    {msg.GrievanceAttachment?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {msg.GrievanceAttachment.map((img, index) => (
                          <div key={index}>
                            {img.fileUrl?.toLowerCase().includes(".pdf") ? (
                              <a
                                href={img.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center w-20 h-20 border border-white rounded-lg bg-[#2c2c2c] hover:bg-[#3a3a3a] transition"
                              >
                                <span className="text-3xl text-red-500">
                                  {reactIcons.fileLogo}
                                </span>
                              </a>
                            ) : (
                              <a
                                href={img.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <img
                                  loading="lazy"
                                  src={img.fileUrl}
                                  alt={`attachment-${index}`}
                                  className="w-20 h-20 object-cover rounded-lg border border-gray-400 hover:opacity-90"
                                />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    <div
                      className={`text-14 md:text-16 ${
                        msg.GrievanceAttachment.length > 0 && "mt-2  "
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                </div>
                <div
                  className={`text-[10px] mt-1 flex ${
                    msg.sentBy === "User" ? "justify-end" : "justify-start"
                  } text-gray-300`}
                >
                  {moment(msg.createdAt).format("DD MMM YYYY, hh:mm A")}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Attached files */}
          {uploadedImages.length > 0 && (
            <div className="border-t border-gray-500 py-2">
              {uploadedImages.map((item, index) => (
                <div
                  key={index}
                  className="flex my-1 items-center justify-between"
                >
                  <span className="bg-gray-600 px-2 py-1 rounded-md text-sm">
                    {index + 1}. {item.name}
                  </span>
                  <span
                    onClick={() => handleRemoveImage(index)}
                    className="text-red-400 cursor-pointer"
                  >
                    {reactIcons.close}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="flex items-center border-t border-gray-500 pt-3">
            <div className="flex items-center w-full bg-[#730000] rounded-full px-2 md:px-4 py-2 shadow-sm">
              <label className="text-gray-300 hover:text-white text-xl mr-1 md:mr-3 cursor-pointer">
                {reactIcons.plus}
                <input
                  type="file"
                  className="hidden"
                  multiple
                  onChange={handleFileAttach}
                />
              </label>

              <input
                type="text"
                placeholder="Write here..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 bg-transparent focus:outline-none text-white placeholder-gray-400"
              />

              <button
                onClick={handleSend}
                disabled={!inputValue.trim() && uploadedImages.length === 0}
                className={`md:ml-3 ml-1 rounded-full p-2 flex items-center justify-center transition ${
                  inputValue.trim() || uploadedImages.length > 0
                    ? "bg-[#1b8ce9] hover:bg-[#1b8ce9] text-white"
                    : "bg-gray-500 text-gray-300 cursor-not-allowed"
                }`}
              >
                {reactIcons.send}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default FlagCommunication;

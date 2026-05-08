import { useCallback, useEffect, useState } from "react";
import { getAuthReq } from "../utils/apiHandlers";

const useNodeList = (setIsLoading) => {
  const [nodeList, setNodeList] = useState([]);
  const [contractAddress, setContractAddress] = useState(null);
  const [addressForScanner, setAddressForScanner] = useState("");

  const getAllAddresses = useCallback(async () => {
    try {
      setIsLoading(true);

      const res = await getAuthReq("/nodes/all");
      const { status, data } = res;

      if (status) {
        const nodeData = [...(data?.data || [])].sort(
          (a, b) => Number(a.id) - Number(b.id)
        );
        setAddressForScanner(nodeData[0]?.miner || "");
        const updateList = nodeData.map((item) => ({
          label: item.index,
          value: item.contract
        }));
        setNodeList([{ label: "ID", value: "" }, ...updateList]);
        if (updateList.length > 0) {
          setContractAddress(updateList[0]);
        }
      } else {
        console.error("Failed to fetch node list", res);
      }
    } catch (error) {
      console.error("Error fetching node list:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllAddresses();
  }, [getAllAddresses]);

  return {
    nodeList,
    contractAddress,
    setContractAddress,
    addressForScanner,
    refetchNodes: getAllAddresses
  };
};

export default useNodeList;

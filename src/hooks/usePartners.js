import { useEffect, useState } from "react";
import { getReq } from "../utils/apiHandlers";

const usePartners = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPartners = async () => {
    setLoading(true);

    const res = await getReq("/partners");

    if (res.status) {
      setData(res.data.data);
    } else {
      setError(res.error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  return { data, loading, error, refetch: fetchPartners };
};

export default usePartners;

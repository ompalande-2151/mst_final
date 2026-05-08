import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const DynamicTitle = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = location.pathname.startsWith("/portal")
      ? "MST Blockchain Portal"
      : "MST Blockchain";
  }, [location.pathname]);

  return null; // This component only updates the title
};

export default DynamicTitle;

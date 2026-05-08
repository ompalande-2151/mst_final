import { useState, useEffect } from "react";

function usePageWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window?.innerWidth : 0
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    function handleResize() {
      setWidth(window?.innerWidth);
    }

    window?.addEventListener("resize", handleResize);
    return () => window?.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

export default usePageWidth;

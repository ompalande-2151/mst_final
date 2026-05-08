import { useEffect, useState } from "react";

export default function useBreakpoint() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!window) return;

    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (width < 640) return "base"; // mobile
  if (width < 768) return "sm";
  if (width < 1024) return "md";
  if (width < 1280) return "lg";
  return "xl";
}

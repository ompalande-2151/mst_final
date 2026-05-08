import React, { useEffect, useRef } from "react";

const MstBuddy3D = () => {
  const containerRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    let destroy;

    async function init() {
      if (typeof window === "undefined") return;

      // load css only in browser
      await import("../../../components/Home/MstBuddy3D/mstbuddy.css");

      if (
        !initialized.current &&
        containerRef.current &&
        !containerRef.current.hasChildNodes()
      ) {
        const module =
          await import("../../../components/Home/MstBuddy3D/MstBuddyAnimation");

        destroy = module.default(containerRef.current);
        initialized.current = true;
      }
    }

    init();

    return () => {
      if (destroy) destroy();
    };
  }, []);

  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.open("https://buddy.mstblockchain.com/", "_blank");
    }
  };

  return (
    <div
      onClick={handleClick}
      className="group fixed bottom-4 right-5 md:bottom-7 md:right-7 z-[9999]"
    >
      <div id="chatbot-container" ref={containerRef}></div>
    </div>
  );
};

export default MstBuddy3D;

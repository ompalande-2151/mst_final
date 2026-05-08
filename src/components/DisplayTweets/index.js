import React, { useEffect } from "react";
import styles from "./DisplayTweets.module.css";

const DisplayTweets = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    script.setAttribute("data-use-service-core", "");
    document.body.appendChild(script);

    // Set up MutationObserver to watch for branding
    // const observer = new MutationObserver(() => {
    //   const branding = document.querySelector('a[href*="elfsight.com"]');
    //   if (branding) {
    //     branding.remove();
    //     observer.disconnect(); // Stop watching once removed
    //   }
    // });

    // // Start observing the entire document
    // observer.observe(document.body, {
    //   childList: true,
    //   subtree: true
    // });

    // return () => observer.disconnect();
  }, []);

  return (
    <div
      class="elfsight-app-9a2645f5-bdf3-4169-ab9e-59506a6a8a80 !font-touche"
      data-elfsight-app-lazy
    ></div>
  );
};

export default DisplayTweets;

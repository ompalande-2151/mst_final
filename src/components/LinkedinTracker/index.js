import { useEffect } from "react";

function LinkedinTracker() {
  useEffect(() => {
    const script1 = document.createElement("script");
    script1.type = "text/javascript";
    script1.innerHTML = `
      _linkedin_partner_id = "8278652";
      window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
      window._linkedin_data_partner_ids.push(_linkedin_partner_id);
    `;
    document.body.appendChild(script1);

    const script2 = document.createElement("script");
    script2.type = "text/javascript";
    script2.async = true;
    script2.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
    document.body.appendChild(script2);

    return () => {
      document.body.removeChild(script1);
      document.body.removeChild(script2);
    };
  }, []);

  // This handles the <noscript> fallback
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: `
          <noscript>
            <img height="1" width="1" style="display:none;" alt=""
              src="https://px.ads.linkedin.com/collect/?pid=8278652&fmt=gif" />
          </noscript>
        `
      }}
    />
  );
}

export default LinkedinTracker;

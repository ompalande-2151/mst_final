import React from "react";
import { socialConnect } from "../../utils/constants";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// import { getAuthReq } from "../../utils/apiHandlers";
// import Cookies from "js-cookie";

const twitterAuthUrl = `https://x.com/i/oauth2/authorize?response_type=code&client_id=${process.env.REACT_APP_CLIENT_ID}&redirect_uri=${process.env.REACT_APP_REDIRECTION_URL}&scope=tweet.read%20users.read%20follows.read%20follows.write&state=state&code_challenge=challenge&code_challenge_method=plain`;

const Rewards = () => {
  const { userData } = useSelector((state) => state?.user || {});
  const navigate = useNavigate();
  const handleTwitterLogin = async () => {
    // window.open(twitterAuthUrl, "_blank", "noopener,noreferrer");
    window.location.href = twitterAuthUrl;
    // const res = await getAuthReq("/auth/twitter/callback");
    // console.log(res, "res dsnmfnmdsnfmdsnfmnsdmn sdnfdshj");
    // console.log(Cookies.get("_twitter_sess"), "sddfkjkj");
    // const { status, data } = res;
    // if (status) {
    //   console.log(data, "dsnmfnmdsnfmdsnfmnsdmn sdnfdshj");
    // }
  };

  return (
    <>
      <div className="h-[100%] w-full md:w-[calc(100%-280px)] pb-10">
        <div className="flex items-center justify-between mb-3 md:mb-10">
          <h4 className="text-white text-start md:text-center text-16 md:text-[24px] lg:text-[24px]">
            Rewards
          </h4>
        </div>

        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {socialConnect.map((item, index) => (
              <>
                {item.title === "Connect Your X" ? (
                  <button
                    disabled={userData?.meta?.twitterId}
                    key={index}
                    type="button"
                    onClick={handleTwitterLogin}
                    className="text-white border border-white p-2 flex items-center justify-center gap-2 rounded-lg h-[66px] md:h-auto"
                  >
                    <img loading="lazy" src={item.img} alt={item.title} />
                    {userData?.meta?.twitterId
                      ? `Connected as ${userData?.meta?.twitterUserName} `
                      : item.title}
                  </button>
                ) : (
                  <>
                    {/* <button
                    key={index}
                    type="button"
                    disabled={userData?.meta?.telegramId}
                    className="text-white border border-white p-2 flex items-center justify-center gap-2 rounded-lg h-[66px] md:h-auto"
                  >
                    {item.title === "Connect Your Telegram" ? (
                      <>
                        <>
                          {userData?.meta?.telegramId ? (
                            <>
                              {" "}
                              <img src={item.img} alt={item.title} />
                              {`Connected as ${userData?.meta?.telegramUserName}`}{" "}
                            </>
                          ) : (
                            <div>{item.component}</div>
                          )}{" "}
                        </>
                      </>
                    ) : (
                      <>
                        <img src={item.img} alt={item.title} />
                        {item.title}{" "}
                      </>
                    )}
                  </button> */}{" "}
                  </>
                )}
              </>
            ))}
          </div>
          <h2 className="mt-10 mb-5 text-white text-26">Activity Board</h2>
          <ul>
            <li className="border-2 border-white rounded-lg px-2 md:px-4 py-4 bg-[#4B464680] text-white mb-5">
              <ul className="flex items-center justify-between gap-2 md:gap-5 text-12 md:text-14">
                <li>1. Complete your KYC and Earn 50 MSTC Reward.</li>
                <li>
                  {userData?.isVerified ? (
                    <button
                      type="button"
                      disabled
                      className="text-white rounded-md font-semibold py-2 px-2 md:px-6 bg-[#ff6969] md:text-16 text-12 whitespace-nowrap"
                    >
                      Claimed
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigate("/portal/kyc")}
                      className="text-white rounded-md font-semibold py-2 px-2 md:px-6 bg-[#730000] md:text-16 text-12 whitespace-nowrap"
                    >
                      Verify & Claim
                    </button>
                  )}
                </li>
              </ul>
            </li>
            <li className="border-2 border-white rounded-lg px-2 md:px-4 py-4 bg-[#4B464680] text-white mb-5">
              <ul className="flex items-center justify-between gap-2 md:gap-5 text-12 md:text-14">
                <li>2. Refer and Earn 12.5 MSTC if user completes KYC.</li>
                <li>
                  <button
                    type="button"
                    className="text-white rounded-md font-semibold py-2 px-2 md:px-6 bg-[#730000] md:text-16 text-12 whitespace-nowrap"
                  >
                    Verify & Claim
                  </button>
                </li>
              </ul>
            </li>
            {/* <li className="border-2 border-white rounded-lg px-2 md:px-4 py-4 bg-[#4B464680] text-white mb-5">
              <ul className="flex items-center justify-between gap-2 md:gap-5 text-12 md:text-14">
                <li>
                  3. Click to share the new post on facebook and earn 10 MSTC
                  Reward.
                </li>
                <li>
                  <button
                    type="button"
                    className="text-white rounded-md font-semibold py-2 px-2 md:px-6 bg-[#EE0000] md:text-16 text-12 whitespace-nowrap"
                  >
                    Verify & Claim
                  </button>
                </li>
              </ul>
            </li>
            <li className="border-2 border-white rounded-lg px-2 md:px-4 py-4 bg-[#4B464680] text-white mb-5">
              <ul className="flex items-center justify-between gap-2 md:gap-5 text-12 md:text-14">
                <li>
                  3. Vote new poll on our telegram channel and earn 10 MSTC
                  Reward.
                </li>
                <li>
                  <button
                    type="button"
                    className="text-white rounded-md font-semibold py-2 px-2 md:px-6 bg-[#EE0000] md:text-16 text-12 whitespace-nowrap"
                  >
                    Verify & Claim
                  </button>
                </li>
              </ul>
            </li> */}
          </ul>
        </div>
      </div>
    </>
  );
};
export default Rewards;

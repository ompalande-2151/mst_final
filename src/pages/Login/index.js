import React, { useEffect, useState } from "react";
import { isYupError, parseYupError } from "../../utils/Yup";
import { loginValidation } from "../../utils/validation";
import { toast } from "react-toastify";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { postReq } from "../../utils/apiHandlers";
import Loader from "../../components/loaders/Loader";
import CaptchaCanvas from "../../components/CaptchaCanvas";
import Cookies from "js-cookie";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { reactIcons } from "../../utils/icons";
import Footer from "../../components/Footer";
import { fetchUserData } from "../../redux/Slice/User/user";
import { useDispatch } from "react-redux";
// import { Maintenance } from "../pageListAsync";
const initialState = {
  dialCode: "",
  emailOrMobile: "",
  password: "",
};
const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [eye, setEye] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState(initialState);
  const [formError, setFormError] = useState(initialState);
  const [focusedInput, setFocusedInput] = useState(null);
  const randomString = Math.random().toString().slice(2, 7);
  const [captcha, setCaptcha] = useState(randomString);
  const [captchaStyles, setCaptchaStyles] = useState([]);
  const refreshString = (e) => {
    e.preventDefault();
    setForm({ ...form, captcha: "" });
    setCaptcha(Math.random().toString().slice(2, 7));
  };
  const handleFocus = (name) => {
    setFocusedInput(name);
  };

  const handleBlur = () => {
    setFocusedInput(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
    setFormError({
      ...formError,
      [name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    try {
      setIsLoading(true);
      await loginValidation.validate(form, {
        abortEarly: false,
      });
      if (captcha !== form.captcha) {
        setFormError({
          ...formError,
          captcha: form.captcha
            ? "Please Enter valid captcha"
            : "Please enter captcha",
        });
        setIsLoading(false);

        return;
      }
      const res = await postReq("/auth/login", form);
      const { status, data } = res;
      if (status) {
        // console.log(data, "data");
        if (data?.referredAs == "User") {
          Cookies.set("accessToken", data.accessToken);
        } else {
          Cookies.set("pfaccessToken", data.accessToken);
        }
        // Cookies.set("referredAs", data.referredAs);
        sessionStorage.setItem("referredAs", data.referredAs);
        Cookies.remove("NotificationShow");

        setTimeout(() => {
          setIsLoading(false);
          dispatch(fetchUserData());
          if (data?.isVerified) {
            navigate("/portal/dashboard");
            // dispatch(fetchUserData());
          } else {
            navigate("/portal/kyc");
          }
          toast.success("Login Successfully");
        }, 500);
      } else {
        toast.error(res?.error?.message);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      if (isYupError(error)) {
        setFormError(parseYupError(error));
      }
    }
  };

  useEffect(() => {
    const randomNumber = (num) => {
      if (num === 1) {
        return Math.floor(Math.random() * 12 + 21);
      } else {
        return Math.floor(Math.random() * 13 + 15);
      }
    };
    const styles = captcha.split("").map(() => ({
      fontSize: randomNumber(1),
      marginRight: randomNumber(2),
    }));
    setCaptchaStyles(styles);
  }, [captcha]);

  return (
    <>
      {/* <Maintenance /> */}
      <div className=" h-[100dvh] portalcss bg-[#0F0F0F]">
        <div className="flex justify-center items-center flex-col h-[calc(100dvh-80px)] relative">
          <div className="text-white px-2 lg:px-0 lg:pt-0 pt-3">
            <div className="pt-2 lg:pt-0 pb-3">
              <h4 className="text-white  lg:mt-[70px] !font-orbitron  text-20 md:text-[40px] lg:text-[46px] text-center">
                <span className="">
                  {" "}
                  Welcome to{" "}
                  <span className="text-[#EE0000]  text-20 md:text-[40px] lg:text-[46px]">
                    MST Blockchain.
                  </span>
                </span>
                <br />
                Log in to Access Your Node Dashboard
              </h4>
            </div>
            <div className="relative z-[9999]">
              <form onSubmit={handleSubmit} className="">
                <div className="max-w-[500px] mx-auto">
                  <div className="input_field mb-3">
                    <div className="input_field">
                      <label className="mb-2 block">Phone Number</label>
                      <PhoneInput
                        country={"in"}
                        value={"num"}
                        onFocus={() => handleFocus("emailOrMobile")}
                        onBlur={handleBlur}
                        onChange={(phone, country) => {
                          setForm({
                            ...form,
                            dialCode: "+" + country.dialCode,
                            emailOrMobile: "+" + phone,
                          });

                          setFormError({
                            ...formError,
                            emailOrMobile: "",
                          });
                        }}
                        dropdownClass="custom-dropdown"
                        inputClass="custom-phone-input py-4 px-2"
                        inputStyle={{
                          background: "#786e6e4d",
                          width: "100%",
                          border: "none",
                          color: "white",
                          height: "46px",
                        }}
                        dropdownStyle={{
                          background: "white",
                          color: "black",
                        }}
                        buttonStyle={{
                          background: "#786e6e4d",
                          border: "none",
                        }}
                        autocompleteSearch="off"
                        className={`bg-[#0F0F0F] text-white border border-[#BEBEBE] rounded-md text-14 ${
                          focusedInput === "emailOrMobile"
                            ? "!border-[#EE0000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />

                      {formError.emailOrMobile && (
                        <div className="form-eror">
                          {formError.emailOrMobile}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="input_field relative">
                    <label className="mb-2 block">Password</label>
                    <div className="flex items-center">
                      <input
                        type={eye ? "text" : "password"}
                        autoComplete="off"
                        placeholder="Enter password"
                        name="password"
                        onChange={handleChange}
                        onFocus={() => handleFocus("password")}
                        onBlur={handleBlur}
                        className={`bg-[#786e6e4d] custom-password-input text-white border text-12 flex-1 pr-12 ${
                          focusedInput === "password"
                            ? "!border-[#EE0000]"
                            : "border-[#BEBEBE]"
                        }`}
                      />
                      <button
                        type="button"
                        className="absolute right-4 top-[36%] transform -translate-y-1/2 cursor-pointer z-0 no-focus-ring"
                        onClick={() => setEye(!eye)}
                      >
                        {eye ? (
                          <AiFillEye className="text-2xl text- mt-6" />
                        ) : (
                          <AiFillEyeInvisible className="text-2xl text-theme-text mt-6" />
                        )}
                      </button>
                    </div>
                    <div
                      className={`flex items-center ${
                        formError.password ? "justify-between" : "justify-end"
                      }`}
                    >
                      {formError.password && (
                        <div className="form-eror mt-0">
                          {formError.password}
                        </div>
                      )}
                      <div className="mt-2">
                        <Link
                          to={"/portal/forgot-password"}
                          className="mb-2 block text-[#EE0000]"
                        >
                          Forgotten password ?
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="input_field mb-3 lg:mb-0">
                    <label className="mb-2 block">Captcha</label>
                    <input
                      type="text"
                      placeholder="Enter Captcha"
                      name="captcha"
                      onChange={handleChange}
                      onFocus={() => handleFocus("captcha")}
                      onBlur={handleBlur}
                      autoComplete="off"
                      className={`text-input bg-[#786e6e4d] text-white border border-[#BEBEBE] text-12 lg:text-14  ${
                        focusedInput === "captcha"
                          ? "!border-[#EE0000]"
                          : "border-[#BEBEBE]"
                      }`}
                    />
                    {formError.captcha && (
                      <div className="form-eror">{formError.captcha}</div>
                    )}
                  </div>
                  <CaptchaCanvas
                    captcha={captcha}
                    captchaStyles={captchaStyles}
                    refreshString={refreshString}
                    reactIcons={reactIcons}
                  />

                  {/* <div className="input_field mb-3 lg:mb-0 mt-4">
                    <div
                      style={{ backgroundImage: 'url("/captcha.png")' }}
                      className={`bg-captcha-img bg-black border-none rounded-lg w-[200px] p-[14px] md:p-[10px] text-center lg:text-18 flex items-center justify-center gap-3`}
                    >
                      {captcha.split("").map((char, index) => (
                        <span
                          className="mr-5 text-black font-semibold text-20"
                          style={{
                            fontSize: `${captchaStyles[index]?.fontSize}px`,
                            marginRight: `${captchaStyles[index]?.marginRight}px`,
                            userSelect: "none",
                            pointerEvents: "none"
                          }}
                          key={index}
                        >
                          {char}
                        </span>
                      ))}
                      <div>
                        <button
                          type="button"
                          className="text-black pt-[10px] text-[26px]"
                          onClick={(e) => refreshString(e)}
                        >
                          {reactIcons.refresh}
                        </button>
                      </div>
                    </div>
                  </div> */}
                  <div className="col-span-2 flex justify-end mt-10">
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="text-black py-2.5 px-8 bg-white rounded-md font-semibold border border-[#730000] min-w-[140px]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="text-white rounded-md font-semibold py-2.5 px-8 bg-[#730000] border border-white ml-4 md:text-16 text-12 min-w-[140px]"
                    >
                      {isLoading ? <Loader /> : "Login"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="fixed right-[8px] lg:right-[0px] bottom-0">
              <div className="fixed left-0 bottom-0">
                <img loading="lazy" src="/images/icon/shape.png" alt="shape" />
              </div>
              <div className="fixed right-0 bottom-0">
                <img
                  loading="lazy"
                  src="/images/wave.png"
                  alt="Loading"
                  className="select-none"
                />
              </div>

              <div className="fixed right-[50px] bottom-[40px]">
                <img
                  loading="lazy"
                  src="/images/outlit/bigbox.png"
                  alt="Wave background"
                  className="w-[85px] opacity-[0.2] select-none lg:opacity-100"
                />
              </div>
              <div className="fixed right-[165px] bottom-[112px]">
                <img
                  loading="lazy"
                  src="/images/outlit/smallbox.png"
                  alt="Wave background"
                  className="w-[50px] opacity-[0.2] select-none lg:opacity-100"
                />
              </div>
            </div>
          </div>
          <div className="hidden md:block relative z-30">
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};
export default Login;

import React from "react";
import RegisterPageMobile from "./RegisterPageMobile";
import RegisterPageDesktop from "./RegisterPageDesktop ";
// import { Maintenance } from "../pageListAsync";

const RegisterPage = () => {
  return (
    <>
      {/* <Maintenance /> */}
      <div className="md:hidden portalcss block">
        <RegisterPageMobile />
      </div>
      <div className="md:block portalcss hidden">
        <RegisterPageDesktop />
      </div>
    </>
  );
};
export default RegisterPage;

// import { isLoggedIn } from '@/utils/apiHandlers';
// import { RightSidebarDrawer } from "@/components";
// import { imageUrl } from "@/utils/apiHandlers";
// import { navLinks } from "@/utils/constants";
// import { reactIcons } from "@/utils/icons";
import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import ReactGA from "react-ga4";
import RightSidebarDrawer from "../../RightSidebarDrawer";
import { imageUrl } from "../../../utils/apiHandlers";
import { navLinks } from "../../../utils/constants";
import { reactIcons } from "../../../utils/icons";
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openRight, setOpenRight] = useState(false);
  const toggleRightDrawer = (newOpen) => () => {
    setOpenRight(newOpen);
  };

  const isChildActive = (links) => {
    return links?.some((link) => location.pathname == link?.link);
  };
  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#000000] py-2 shadow-[0px_-1px_1px_0px_#0000001A]">
        <div className="container flex items-center justify-between">
          <div className="cursor-pointer" onClick={() => navigate("/")}>
            <img
              loading="lazy"
              src={imageUrl + "/images/logo.png"}
              alt="LOGO"
              className="h-14"
            />
          </div>
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((item, index) => {
              const isParentActive =
                location.pathname === item.path || isChildActive(item.links);
              return (
                <div key={index} className="group relative">
                  <NavLink
                    to={item.path && item.path !== "/abc" && item.path}
                    onClick={() => {
                      ReactGA.event({
                        category: "Event Tracking",
                        action: item.title,
                        label: window?.location?.pathname,
                        value: 0
                      });
                    }}
                    className={`group relative inline-block ${
                      isParentActive
                        ? "font-bold text-[#EE0000]"
                        : "font-normal text-white"
                    } font-poppins text-14`}
                    key={index}
                  >
                    <span
                      className={`relative after:absolute after:bottom-[-3px] after:left-0 after:h-[2px] after:bg-[#EE0000] after:transition-all after:duration-300 ${
                        isParentActive
                          ? "after:w-full"
                          : "after:w-0 group-hover:after:w-full"
                      } `}
                    >
                      {item.title}
                    </span>
                  </NavLink>
                </div>
              );
            })}
          </div>
          <div
            onClick={() => setOpenRight(true)}
            className="text-2xl text-white lg:hidden"
          >
            {reactIcons.hamburger}
          </div>
        </div>
      </nav>
      <RightSidebarDrawer
        setOpen={setOpenRight}
        toggleDrawer={toggleRightDrawer}
        open={openRight}
      />
    </>
  );
};

export default Navbar;

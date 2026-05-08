import PropTypes from "prop-types";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReactGA from "react-ga4";
import { reactIcons } from "../../utils/icons";
import { useTranslation } from "react-i18next";

const SidebarLinks = ({ item, setOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState({});
  const navigate = useNavigate();
  const { t } = useTranslation("header");

  const toggleLinks = () => {
    item.title === "Node Earning Programme"
      ? window?.open(item.path, "_blank")
      : navigate(item.path);

    setIsOpen(!isOpen);
    !item.links && setOpen(false);
  };

  const handleInnerLinks = () => {
    setOpen(false);
  };

  const toggleGroup = (subheading) => {
    setOpenGroups((prev) => ({
      ...prev,
      [subheading]: !prev[subheading],
    }));
  };

  return (
    <div className="border-b border-primary-200 text-white py-1">
      {/* Main Title */}
      <div
        onClick={() => {
          toggleLinks();
          ReactGA.event({
            category: "Event Tracking",
            action: item.title,
            label: window?.location?.pathname,
            value: 0,
          });
        }}
        className="flex items-center justify-between font-orbitron text-[18px] font-normal cursor-pointer"
      >
        {t(item.title)}
        {item.links && (
          <span className={`${isOpen ? "rotate-180" : ""}`}>
            {reactIcons.dropArrow}
          </span>
        )}
      </div>

      {/* Dropdown for groups */}
      {isOpen && (
        <div className="pl-3">
          {item?.links?.map((group, gi) => (
            <div key={gi} className="mt-2">
              {/* Subheading with dropdown icon */}
              <div
                onClick={() => toggleGroup(group.subheading)}
                className="flex items-center justify-between cursor-pointer"
              >
                <p className="mb-1 font-medium text-[16px] font-touche text-white">
                  {group.subheading}
                </p>
                <span
                  className={`transition-transform ${
                    openGroups[group.subheading] ? "rotate-180" : ""
                  }`}
                >
                  {reactIcons.dropArrow}
                </span>
              </div>

              {/* Links inside subheading */}
              {openGroups[group.subheading] && (
                <div className="pl-3 flex flex-col">
                  {group.items.map((line, i) => (
                    <>
                      {line.link.startsWith("http") ? (
                        <a
                          href={line.link}
                          key={i}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cursor-pointer pb-2 text-[14px] font-touche text-white"
                        >
                          {line.head}
                        </a>
                      ) : (
                        <Link
                          to={line.link !== "/abc" && line.link}
                          onClick={() => handleInnerLinks()}
                          className="cursor-pointer pb-2 text-[14px] font-touche text-white"
                          key={i}
                        >
                          <p className="mt-1">{line.head}</p>
                        </Link>
                      )}
                    </>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

SidebarLinks.propTypes = {
  item: PropTypes.object,
  setOpen: PropTypes.func,
};

export default SidebarLinks;

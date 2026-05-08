import React from "react";
import { Link } from "react-router-dom";
import { reactIcons } from "../../utils/icons";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { t } = useTranslation("notfound");
  return (
    <div className="flex h-screen w-full items-center justify-center bg-white p-5">
      <div className="relative max-w-[750px] text-center">
        <div className="absolute -right-10 -top-10 text-2xl font-bold text-primary-200">
          {" "}
          {reactIcons.circle}
        </div>
        <div className="absolute -bottom-10 -left-10 text-2xl font-bold text-primary-200">
          {" "}
          {reactIcons.square}
        </div>
        <div className="absolute -bottom-10 -right-10 text-4xl font-bold text-primary-200">
          {" "}
          {reactIcons.dropArrow}
        </div>
        <div className="absolute -left-10 -top-32 text-2xl font-bold text-primary-200">
          {" "}
          {reactIcons.plus}
        </div>

        <h1 className="mb-10 mt-5 text-[54px] font-bold text-primary-200">
          404
        </h1>
        <p className="my-5 text-24 font-bold">{t("title")} </p>
        {/* <p className="mb-10 text-16 text-[#7C7C7C]">{t("description")}</p> */}
        <Link
          to="/"
          className="mt-10 rounded-lg bg-primary-200 px-5 py-2 text-white"
        >
          {t("backToHome")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

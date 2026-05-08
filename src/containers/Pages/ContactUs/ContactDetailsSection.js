import React, { useState, useEffect } from "react";
import ArrowBtn from "../../../components/Common/ArrowBtn";
import { getImageUrl, postContactReq } from "../../../utils/apiHandlers";
import { useTranslation } from "react-i18next";

const ContactDetailsSection = () => {
  const { t } = useTranslation("contact");
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    mobile: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notice]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validateForm = () => {
    let newErrors = {};

    if (!formData.fullname.trim()) {
      newErrors.fullname = t("contactPage.errors.fullNameRequired");
    }

    if (!formData.email.trim()) {
      newErrors.email = t("contactPage.errors.emailRequired");
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t("contactPage.errors.emailInvalid");
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = t("contactPage.errors.contactRequired");
    } else if (formData.mobile.length < 8) {
      newErrors.mobile = t("contactPage.errors.contactInvalid");
    }

    if (!formData.description.trim()) {
      newErrors.description = t("contactPage.errors.messageRequired");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotice(null);

    if (!validateForm()) return;

    setLoading(true);
    const res = await postContactReq("/support", formData);

    if (res.ok) {
      setNotice({
        type: "success",
        text: "Your message has been sent successfully!",
      });
      setFormData({ fullname: "", email: "", mobile: "", description: "" });
    } else {
      setNotice({
        type: "error",
        text: res?.error || "Something went wrong. Please try again.",
      });
    }
    setLoading(false);
  };

  return (
    <section
      id="contact-details"
      className="relative bg-cover bg-no-repeat bg-top z-30 overflow-hidden"
      style={{
        backgroundImage: `url(${getImageUrl(
          "/images/contact/contact-us-bg.png"
        )})`,
      }}
    >
      <div className="relative px-5 lg:px-10 py-10 2xl:px-0 md:py-20 min-h-screen max-w-[1600px] mx-auto flex items-center justify-center">
        <div
          data-aos="zoom-in"
          className="max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center p-5 rounded-[48px] border border-[#D90000] bg-[#151515]"
        >
          <div>
            <img
              loading="lazy"
              src="/images/contact/contact-us-img.png"
              alt="Contact"
              className="w-auto h-auto md:w-[500px] md:h-[600px] rounded-[32px]"
            />
          </div>

          <div className="flex flex-col gap-4 items-center">
            <h3 className="mb-3 text-white text-left font-orbitron font-normal font-new-40 w-full">
              {t("contactPage.formTitle")}
            </h3>

            <form
              onSubmit={handleSubmit}
              className="w-full space-y-5 !text-white font-touche"
            >
              {/* Full Name */}
              <div className="flex flex-col w-full">
                <label className="mb-1 text-sm">
                  {t("contactPage.fields.fullName")}
                </label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder={t("contactPage.fields.placeholderName")}
                  className="bg-transparent w-full placeholder:text-[#4D4D4D] border border-[#4D4D4D] focus:border-red-700 !text-white rounded-md px-4 py-2 outline-none"
                />
                {errors.fullname && (
                  <span className="text-red-400 text-xs mt-1">
                    {errors.fullname}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm">
                  {t("contactPage.fields.email")}
                </label>
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Michael.scott@gmail.com"
                  className="bg-transparent placeholder:text-[#4D4D4D] border border-[#4D4D4D] focus:border-red-700 !text-white rounded-md px-4 py-2 outline-none"
                />
                {errors.email && (
                  <span className="text-red-400 text-xs mt-1">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Contact */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm">
                  {t("contactPage.fields.contact")}
                </label>
                <input
                  type="text"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="+91-365595236"
                  className="bg-transparent placeholder:text-[#4D4D4D] border border-[#4D4D4D] focus:border-red-700 !text-white rounded-md px-4 py-2 outline-none"
                />
                {errors.mobile && (
                  <span className="text-red-400 text-xs mt-1">
                    {errors.mobile}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label className="mb-1 text-sm">
                  {t("contactPage.fields.message")}
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  placeholder={t("contactPage.fields.placeholderMessage")}
                  className="bg-transparent !h-auto resize-none placeholder:text-[#4D4D4D] border border-[#4D4D4D] focus:border-red-700 !text-white rounded-md px-4 py-2 outline-none"
                />
                {errors.description && (
                  <span className="text-red-400 text-xs mt-1">
                    {errors.description}
                  </span>
                )}
              </div>

              {/* Submit */}
              <div className="w-fit pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="disabled:opacity-50"
                >
                  <ArrowBtn
                    title={
                      loading
                        ? t("contactPage.button.sending")
                        : t("contactPage.button.submit")
                    }
                  />
                </button>
              </div>

              {/* Notice */}
              {notice && (
                <p
                  className={`text-sm mt-3 p-[10px] border border-white/60 w-fit rounded-[14px] ${
                    notice.type === "success"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {notice.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactDetailsSection;

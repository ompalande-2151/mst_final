import React from "react";

const Terms = () => {
  return (
    <section id="terms" className="container ">
      <h1 className="mt-5 text-24 font-bold leading-10 lg:mt-10 lg:text-[36px] lg:leading-[68px] text-white">
        Terms and Condition
      </h1>
      <p className="mb-3 text-14 leading-[32px] text-white lg:mb-7 lg:text-20">
        Last Updated: February 2024
      </p>
      <div className="mb-5 rounded-lg bg-[#F2F2F2] lg:mb-10">
        <p className="p-6 text-16 font-medium leading-7 lg:text-20">
          Please read these terms and conditions carefully before using the MST
          Blockchain website. By accessing or using our website, you agree to be
          bound by these terms and conditions.
        </p>
      </div>

      <h2 className="head-2">Acceptance of Terms: </h2>
      <p className="para-2">
        By accessing or using the MST Blockchain website, you acknowledge that
        you have read, understood, and agreed to these terms and conditions, as
        well as our privacy policy. If you do not agree to these terms, please
        refrain from using our website.
      </p>
      <h2 className="head-2">Use of the Website: </h2>
      <p className="para-2">
        The MST Blockchain website is intended for informational and investment
        purposes only. You agree to use the website solely for lawful purposes
        and in compliance with all applicable laws and regulations.
      </p>
      <h2 className="head-2"> Investment Risks:</h2>
      <p className="para-2">
        Investing in blockchain assets, even in fractional ownership, involves
        inherent risks. You acknowledge that investing in blockchain carries the
        potential for financial loss, and past performance is not indicative of
        future results. It is your responsibility to evaluate the risks
        associated with any investment opportunity and make informed investment
        decisions.
      </p>
      <h2 className="head-2">No Investment Advice: </h2>
      <p className="para-2">
        MST Blockchain does not provide investment advice, endorsement,
        analysis, or recommendations regarding any securities. The information
        provided on our website is for informational purposes only. We recommend
        that you consult with licensed legal professionals and investment
        advisors for any legal, tax, insurance, or investment advice.
      </p>
      <h2 className="head-2"> Accuracy of Information:</h2>
      <p className="para-2">
        While we strive to provide accurate and up-to-date information on our
        website, we do not guarantee the accuracy, completeness, or timeliness
        of the information provided. Any reliance you place on the information
        is at your own risk.
      </p>
      <h2 className="head-2"> Third-Party Content and Links:</h2>
      <p className="para-2">
        The MST Blockchain website may contain links to third-party websites or
        resources. We do not endorse or control the content of these third-party
        websites, and we are not responsible for any damages or losses incurred
        as a result of your use of or reliance on any third-party content or
        resources.
      </p>
      <h2 className="head-2">Intellectual Property: </h2>
      <p className="para-2">
        All intellectual property rights related to the MST Blockchain website,
        including but not limited to trademarks, logos, design elements, and
        content, are owned by MST Blockchain or our licensors. You may not use,
        reproduce, modify, or distribute any of our intellectual property
        without our prior written consent.
      </p>
      <h2 className="head-2">Limitation of Liability: </h2>
      <p className="para-2">
        To the extent permitted by law, MST Blockchain and its affiliates,
        directors, officers, employees, or agents shall not be liable for any
        direct, indirect, incidental, consequential, or punitive damages arising
        out of or in connection with your use of the website, including but not
        limited to any investment decisions made based on the information
        provided.
      </p>
      <h2 className="head-2"> Modification of Terms:</h2>
      <p className="para-2">
        MST Blockchain reserves the right to modify these terms and conditions
        at any time without prior notice. Any changes will be effective
        immediately upon posting on our website. Your continued use of the
        website after the modifications will constitute your acceptance of the
        updated terms.
      </p>
      <h2 className="head-2"> Governing Law and Jurisdiction:</h2>
      <p className="para-2">
        These terms and conditions shall be governed by and construed in
        accordance with the laws of the jurisdiction where MST Blockchain
        operates. Any disputes arising out of or relating to these terms shall
        be subject to the exclusive jurisdiction of the courts in that
        jurisdiction.
      </p>
      <p className="para-2">
        If you have any questions or concerns about these terms and conditions,
        please contact us at{" "}
        <button
          type="button"
          onClick={(e) => {
            window.location.href = "mailto:contact@mstblockchain.com";
            e.preventDefault();
          }}
          // onClick={() =>
          //   (window.location.href = 'mailto:contact@mstblockchain.com')
          // }
        >
          contact@mstblockchain.com
        </button>
        .
      </p>
      <p className="para-2">
        Please note that these terms and conditions are subject to change and it
        is your responsibility to review them periodically for any updates.
      </p>
    </section>
  );
};

export default Terms;

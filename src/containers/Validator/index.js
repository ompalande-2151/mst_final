import React from "react";
import { motion } from "framer-motion";
import { imageUrl } from "../../utils/apiHandlers";

const Validator = () => {
  return (
    <>
      <section>
        <div
          className="grid grid-cols-1 gap-5 py-10 wlg:grid-cols-2 wlg:py-20"
          id="validator"
        >
          <div className="mx-3 flex flex-col wlg:container wmd:mx-6 wlg:mx-12 wlg:pr-10">
            <div className="flex items-center gap-5">
              <h1 className="mb-4 flex text-18  font-black leading-[25px] wmd:leading-[45px] wmd:text-[39px]">
                <span className="border-b-[4px] border-[#e00] pr-1 text-primary-200">
                  Role
                </span>{" "}
                <span className="border-b-[4px] border-[#000] pl-1">
                  of Validators in Blockchain
                </span>
              </h1>
              <img
                loading="lazy"
                src={imageUrl + "/images/ecosystem/trending_down.png"}
                alt="trending_down"
              />
            </div>
            <div>
              <p className="mb-10 text-black text-18">
                Validators are responsible for verifying and validating
                transactions within a blockchain. They ensure the integrity and
                security of the network by confirming transactions and adding
                them to the blockchain.. Validators prevent fraud and
                double-spending, keeping the blockchain trustworthy. Ensures
                that no single entity controls the network, promoting fair
                distribution of power. By validating blocks, they help improve
                the speed and efficiency of transactions.
              </p>
            </div>
            <div className="wmd:flex  flex-row  items-center  justify-between gap-5">
              <button className="rounded-lg mb-10 wmd:mb-0 bg-primary-200 px-10 py-4 text-16 font-semibold text-white">
                Rewards
              </button>
              <p className="text-18 text-black">
                Validators earn tokens/cryptocurrency as rewards for their
                services. Those who stake tokens as validators earn returns
                based on their stake.
              </p>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: "100vw" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100vw" }}
            transition={{ type: "spring", duration: 1 }}
            className="relative hidden wlg:block"
          >
            <div className="absolute z-10 wlg:left-[70px] wlg:top-0 wxl:bottom-auto wxl:left-[320px] wxl:top-0">
              <div className="relative h-[400px] w-[400px] wxl:h-[330px] wxl:w-[330px]">
                <img
                  loading="lazy"
                  src={imageUrl + "/images/ecosystem/validator-3.png"}
                  alt=""
                  className="a-top-new absolute bottom-0 left-[-90px] z-10 w-[250px]"
                />
                <img
                  loading="lazy"
                  src={imageUrl + "/images/ecosystem/validator-2.png"}
                  alt=""
                  className="absolute bottom-0 left-0 right-0 top-0"
                />
              </div>
            </div>
            <img
              loading="lazy"
              src={imageUrl + "/images/ecosystem/validator-1.png"}
              className="ml-auto max-h-[340px]"
              alt=""
            />
          </motion.div>
        </div>
        {/* <div className="flex-center mx-auto mb-10 max-w-5xl flex-col">
        <h1 className="text-center text-[40px] font-semibold leading-[60px] text-primary-200 wmd:mb-10 wmd:text-[56px]">
          Role of Validators in Blockchain
        </h1>
        <p className="mb-10 text-16">
          Validators are responsible for verifying and validating transactions
          within a blockchain. They ensure the integrity and security of the
          network by confirming transactions and adding them to the blockchain..
          Validators prevent fraud and double-spending, keeping the blockchain
          trustworthy. Ensures that no single entity controls the network,
          promoting fair distribution of power. By validating blocks, they help
          improve the speed and efficiency of transactions.
        </p>
        <div className="flex items-center justify-between gap-5">
          <button className="rounded-lg bg-primary-200 px-10 py-4 text-16 text-white">
            Rewards
          </button>
          <p className="text-16">
            Validators earn tokens/cryptocurrency as rewards for their services.
            Those who stake tokens as validators earn returns based on their
            stake.
          </p>
        </div>
      </div> */}
        <div className="flex-center mx-auto max-w-5xl flex-col py-10 wlg:py-20">
          <h1 className="text-center text-[40px] font-semibold leading-[60px] text-primary-200 wmd:mb-10 wmd:text-[56px]">
            Become a Validator
          </h1>
          <div className="flex flex-col gap-5 p-2 wmd:flex-row">
            <div className="flex h-[180px] w-full items-center text-black rounded-lg bg-primary-200 p-5 text-center wmd:w-[220px]">
              MST blockchain offers validator services to the community without
              requiring individual validator setups.
            </div>
            <div className="flex h-[180px] w-full items-center text-black rounded-lg bg-[#ccc] p-5 text-center wmd:w-[220px]">
              All technical configurations will be managed by Masterstroke
              Technosoft.
            </div>
            <div className="flex h-[180px] w-full items-center rounded-lg bg-primary-200 p-5 text-center wmd:w-[220px]">
              Community members can start earning rewards immediately after
              their investment.
            </div>
          </div>
        </div>

        {/* <div className="relative grid grid-cols-1 overflow-hidden bg-primary-200 px-[15px] py-[40px] shadow-xl wmd:py-[90px] wlg:grid-cols-2 wlg:px-[80px] wxl:px-[100px]">
        <div className="flex items-center">
          <h2 className="mb-3 text-[40px] font-bold leading-[50px] text-white wmd:mb-0 wmd:text-[50px] wmd:leading-[70px] wlg:leading-[90px] wxl:text-[66px]">
            Validators Explorer
          </h2>
        </div>
        <div className="flex flex-col items-start justify-center wlg:items-end">
          <p className="mb-4 block text-[16px] leading-[29px] text-white wmd:hidden wmd:text-[35px] wmd:leading-[52px] wlg:text-right">
            Explore the MST Validators and become a vital contributor to
            maintaining network security and strengthen the blockchain
            ecosystem.
          </p>
          <p className="mb-4 hidden text-[16px] leading-[29px] text-white wmd:block wlg:text-right wlg:text-[24px] wlg:leading-[43px] wxl:text-[23px] xwxl:text-[33px] xwxl:leading-[52px]">
            Explore the MST Validators and
            <br /> become a vital contributor to
            <br /> maintaining network security and
            <br />
            strengthen the blockchain ecosystem.
          </p>
        </div>
      </div> */}

        {/* <div
        className="grid grid-cols-1 gap-5 py-10 wlg:grid-cols-2 wlg:py-20"
        id="gamingPlatform"
      >
        <div className="hidden items-start justify-start wlg:flex">
          <motion.img
            initial={{ opacity: 0, x: '-100vw' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100vw' }}
            transition={{ type: 'spring', duration: 1 }}
            src={imageUrl + '/images/ecosystem/faster-smarter.png'}
            className="max-h-[626px]"
            alt=""
          />
        </div>
        <div className="mx-3 flex flex-col justify-end wlg:container wlg:px-12">
          <h1 className="mb-4 text-[40px] font-bold leading-[50px] text-primary-200 wmd:text-[50px] wmd:leading-[68px] wlg:text-[70px] wlg:leading-[98px] wxl:text-[90px]">
            Digital Platforms
          </h1>
          <h2 className="mb-4 text-[39px] font-black leading-[45px]">
            Go Bigger, Faster & Smarter
          </h2>
          <h3 className="mb-4 text-20 font-semibold">
            Power Your Platforms with MST Blockchain
          </h3>
          <p className="mb-10 text-16">
            MST Blockchain is revolutionizing digital platforms by delivering a
            secure, decentralized infrastructure that enhances transparency and
            efficiency across multiple industries. From supply chain management
            to real estate, healthcare, and even real-world tokenization, MST
            enables verifiable transactions. Its immutable ledger guarantees
            data integrity, eliminating the need for third-party audits and
            reducing operational risks. By integrating MST, digital platforms
            can optimize their ecosystems for scalability, trust, and equitable
            access, creating a foundation for innovation across various sectors
            in the digital landscape.
          </p>
        </div>
      </div> */}
        {/* <div className="relative grid grid-cols-1 overflow-hidden bg-primary-200 px-[15px] py-[40px] shadow-xl wmd:py-[90px] wlg:grid-cols-2 wlg:px-[80px] wxl:px-[100px]">
        <div className="flex items-center">
          <h2 className="mb-3 text-[40px] font-bold leading-[50px] text-white wmd:mb-0 wmd:text-[50px] wmd:leading-[70px] wlg:leading-[90px] wxl:text-[66px]">
            Industry Outlook
          </h2>
        </div>
        <div className="flex flex-col items-start justify-center wlg:items-end">
          
          <p className="mb-4 hidden text-[16px] leading-[29px] text-white wmd:block wlg:text-right wlg:text-[24px] wlg:leading-[43px] wxl:text-[23px] xwxl:text-[33px] xwxl:leading-[52px]">
            The adoption of blockchain is expected to grow by 70% over the next
            five years, with transparency and efficient payment systems being
            key drivers. By adopting MST Blockchain, digital platforms position
            themselves at the forefront of innovation.
          </p>
        </div>
      </div> */}
        {/* <div
        className="grid grid-cols-1 gap-5 pt-10 wlg:grid-cols-2 wlg:pt-20"
        id="gamers"
      >
        <div className="mx-3 flex flex-col justify-end pb-12 wlg:container wmd:mx-6 wlg:mx-12 wlg:pr-10">
          <h1 className="mb-4 text-[40px] font-bold leading-[50px] text-primary-200 wmd:text-[50px] wmd:leading-[68px] wlg:text-[70px] wlg:leading-[98px] wxl:text-[90px]">
            Netizens
          </h1>
          <h2 className="mb-4 text-[39px] font-black leading-[45px]">
            Redefining Your Journey.
          </h2>
          <h3 className="mb-4 text-20 font-semibold">
            A Future Built On Trust and Mutual Benefits
          </h3>
          <p className="mb-10 text-16">
            Step into a digital landscape where ownership and control over your
            assets are paramount. With MST Blockchain, netizens can harness the
            power of cryptographic security to ensure that their digital assets
            are not only safeguarded but also easily accessible through our
            innovative SARAL protocol. This environment prioritizes fairness and
            transparency, placing users at the center of every transaction.
            Enjoy peace of mind knowing that your interactions are secure and
            that you can fully engage with the digital world on your terms.
          </p>
        </div>
        <div className="hidden items-start justify-end wlg:flex">
          <motion.img
            initial={{ opacity: 0, x: '100vw' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100vw' }}
            transition={{ type: 'spring', duration: 1 }}
            src={imageUrl + '/images/ecosystem/gaming-player.png'}
            className="max-h-[626px]"
            alt=""
          />
        </div>
      </div> */}
        {/* <div className="relative mb-10 grid grid-cols-1 overflow-hidden bg-primary-200 px-[15px] py-[40px] shadow-xl wmd:mb-20 wmd:py-[90px] wlg:mb-40 wlg:grid-cols-2 wlg:px-[80px] wxl:px-[100px]">
        <div className="flex items-center">
          <h2 className="mb-3 text-[40px] font-bold leading-[50px] text-white wmd:mb-0 wmd:text-[50px] wmd:leading-[70px] wlg:leading-[90px] wxl:text-[66px]">
            Grow Digitally
          </h2>
        </div>
        <div className="flex flex-col items-start justify-center wlg:items-end">
          <p className="mb-4 block text-[16px] leading-[29px] text-white wmd:hidden wmd:text-[35px] wmd:leading-[52px] wlg:text-right">
            Ready to experience a transparent ecosystem on MST Blockchain? Don’t
            wait to get started and dive into the future that lets your
            abilities shine.
          </p>
          <p className="mb-4 hidden text-[16px] leading-[29px] text-white wmd:block wlg:text-right wlg:text-[24px] wlg:leading-[43px] wxl:text-[23px] xwxl:text-[33px] xwxl:leading-[52px]">
            Validators Explorer
            <br /> Explore the MST Validators and
            <br /> become a vital contributor to
            <br />
            maintaining network security and
            <br /> strengthen the blockchain ecosystem.
          </p>
        </div>
      </div> */}
      </section>
      <section className="container">
        <div className="mb-3 rounded-md bg-[#F2F2F2] p-5">
          <h2 className="p-head-2 leading-none">
            <span className="text-primary-200">Benefits of Becoming</span>
            <span className="text-black"> a Validator: </span>
          </h2>
          <p className="p-para-2 text-black mb-0">
            Validators play a critical role in maintaining and enhancing the
            platform’s network. By becoming a validator, you not only contribute
            to the ecosystem but also gain access to a range of exclusive
            benefits.
          </p>
        </div>
        <div className="mb-3 rounded-md  bg-[#F2F2F2] p-5">
          <h2 className="p-head-2 leading-none">
            <span className="text-primary-200">Earn Rewards</span>{" "}
            <span className="text-black">
              by Actively Participating in the Network:{" "}
            </span>
          </h2>
          <p className="p-para-2 text-black mb-0">
            Becoming a validator is more than just a role—it’s an opportunity to
            be an integral part of the platform&apos;s ecosystem while earning
            cryptocurrency. Validators are responsible for securing the network,
            validating transactions, and ensuring the smooth functioning of the
            blockchain. In return for their essential contributions, validators
            receive consistent crypto rewards, providing a steady and
            potentially lucrative income stream. This is not just an opportunity
            to earn; it’s a way to make a meaningful impact on the platform’s
            decentralization and security.
          </p>
        </div>
        <div className="mb-3 rounded-md bg-[#F2F2F2] p-5">
          <h2 className="p-head-2 leading-none">
            Enjoy Significant Savings with{" "}
            <span className="text-primary-200">Free Gas Fees</span>
            <span className="text-black"> for Project Operations: </span>
          </h2>
          <p className="p-para-2 text-black mb-0">
            Validators are granted free gas fees of up to $2,000 for their
            project operations, allowing them to save on essential costs. This
            benefit directly reduces the financial burden of developing and
            deploying applications, empowering validators to channel their
            resources into innovation and growth. Whether you&apos;re running
            complex smart contracts or managing day-to-day blockchain
            operations, this perk ensures your project stays cost-efficient.
          </p>
        </div>
        <div className="mb-3 rounded-md bg-[#F2F2F2] p-5">
          <h2 className="p-head-2 leading-none">
            Be the First to Access{" "}
            <span className="text-primary-200">
              <span className="text-black">Cutting-Edge Developer Tools</span>
            </span>
            :{" "}
          </h2>
          <p className="p-para-2 text-black mb-0">
            As a validator, you gain exclusive early access to advanced
            developer tools before they are made widely available. This early
            access ensures that you are always one step ahead in leveraging the
            latest technologies and resources to build, test, and deploy your
            projects more effectively. Whether it’s optimized frameworks,
            enhanced debugging tools, or new API features, this benefit equips
            you to stay competitive in the rapidly evolving blockchain
            landscape.
          </p>
        </div>
        <div className="mb-3 rounded-md bg-[#F2F2F2] p-5">
          <h2 className="p-head-2 leading-none">
            <span className="text-black">Benefit from </span>
            <span className="text-primary-200">
              Free Consultation and Professional Development
            </span>{" "}
            <span className="text-black"> Support: </span>
          </h2>
          <p className="p-para-2 text-black mb-0">
            Navigating the complexities of blockchain project development can be
            challenging, but as a validator, you don’t have to go it alone.
            Validators receive free consultations and dedicated support from a
            team of experienced developers. This assistance can cover a wide
            range of needs, from brainstorming ideas and fine-tuning your
            project architecture to troubleshooting issues and deploying your
            application seamlessly. This hands-on support ensures that your
            project development process is as smooth and efficient as possible.
          </p>
        </div>
        <div className="mb-3 rounded-md bg-[#F2F2F2] p-5">
          <h2 className="p-head-2 leading-none">
            <span className="text-primary-200">Secure Your Spot</span>
            <span className="text-black">
              {" "}
              for Future Validator Opportunities:{" "}
            </span>
          </h2>
          <p className="p-para-2 text-black mb-0">
            Becoming a validator today comes with long-term advantages,
            including a pre-reserved spot for future validator roles. As the
            platform grows and expands, the demand for validators will likely
            increase. By securing your place now, you position yourself as a key
            participant in the network’s future operations. This ensures that
            you remain at the forefront of the ecosystem’s advancements,
            enjoying sustained opportunities to contribute and earn as the
            platform scales.
          </p>
        </div>
      </section>
    </>
  );
};

export default Validator;

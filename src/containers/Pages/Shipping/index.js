import React from "react";
// `'` can be escaped with `&apos;`, `&lsquo;`, `&#39;`, `&rsquo;`.eslintreact/no-unescaped-entities

const Shipping = () => {
  return (
    <section className="container">
      <h2 className="mt-5 text-20 leading-9 wlg:mt-10 wlg:text-[30px] wlg:leading-[48px]">
        MST Blockchain
      </h2>
      <h1 className="text-[28px] font-bold leading-9 wlg:text-[36px] wlg:leading-[68px]">
        Shipping and Refund Policy
      </h1>
      <p className="mb-3 text-14 leading-[32px] text-[#00000073] wlg:mb-7 wlg:text-20">
        Last updated: 28 April, 2024
      </p>
      <p className="p-para-2">
        At MST Blockchain, we strive to provide a seamless and transparent
        shipping experience, ensuring of digital products are delivered securely
        and efficiently
      </p>

      <div>
        <h2 className="p-head-2">
          1. Digital Products ( Tokens, and Digital Assets){" "}
        </h2>
        <p className="p-para-2">
          Digital products purchased or transferred through our platform are
          delivered via blockchain technology, providing a secure, transparent,
          and immutable record of ownership.
        </p>
        <h3 className="p-head-2 ml-4 text-18">Digital Asset Cancellations </h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Upon confirmation of your transaction, the digital asset (NFT,
            token, or other digital item) will be transferred to your digital
            wallet.
          </li>
          <li className="p-para-2 list-disc leading-5">
            Delivery of digital assets is typically instantaneous once the
            transaction is validated on the blockchain. However, network
            congestion may occasionally cause delays. You will receive a
            confirmation on the blockchain for your transaction, which can be
            viewed using a blockchain explorer.
          </li>
          <li className="p-para-2 list-disc leading-5">
            All sales of digital assets, NFTs, or tokens are final. We do not
            offer refunds, returns, or exchanges for these purchases under any
            circumstances.
          </li>
        </ul>
        <h3 className="p-head-2 ml-4 text-18">Gas Fees </h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Delivery of digital assets requires network (gas) fees, which are
            payable by the buyer during the transaction. These fees are
            non-refundable, even in the case of transaction cancellations or
            returns (if applicable).
          </li>
        </ul>
      </div>

      <div>
        <h2 className="p-head-2">
          2. Physical Goods (Blockchain-Tracked Items){" "}
        </h2>
        <p className="p-para-2">
          For purchases involving physical goods, we partner with sellers to
          ensure that shipping and delivery are tracked via blockchain, offering
          enhanced transparency and security throughout the shipping process.
        </p>
        <h3 className="p-head-2 ml-4 text-18">Shipping Confirmation</h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Once your order for physical goods has been processed and
            dispatched, you will receive a shipping confirmation, along with a
            tracking number (if applicable).
          </li>
          <li className="p-para-2 list-disc leading-5">
            The shipping status may also be recorded on the blockchain for
            secure and verifiable tracking of the delivery process.
          </li>
        </ul>
        <h3 className="p-head-2 ml-4 text-18">Delivery Times </h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Delivery times vary based on the sellers location, shipping method,
            and destination. Estimated delivery times will be provided at
            checkout.
          </li>
          <li className="p-para-2 list-disc leading-5">
            Please note that international shipping may be subject to customs
            clearance, which could result in delays beyond our control.
          </li>
        </ul>
        <h3 className="p-head-2 ml-4 text-18">Shipping Fees </h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Shipping fees are determined by the seller and will be clearly
            displayed during the checkout process. These fees are separate from
            blockchain transaction fees.
          </li>
          <li className="p-para-2 list-disc leading-5">
            The buyer is responsible for any applicable customs duties, taxes,
            or import fees based on their countrys regulations.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="p-head-2">3. Tracking and Proof of Delivery</h2>
        <p className="p-para-2">
          For both digital and physical goods, blockchain technology ensures
          transparency and accountability throughout the transaction and
          delivery process.
        </p>
        <h3 className="p-head-2 ml-4 text-18">
          Blockchain Proof of Delivery (Digital Assets)
        </h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Digital assets are transferred directly to your wallet upon
            purchase, and the transaction hash serves as proof of delivery.
          </li>
          <li className="p-para-2 list-disc leading-5">
            You can verify the receipt of your digital product through any
            blockchain explorer by entering the transaction hash.
          </li>
        </ul>
        <h3 className="p-head-2 ml-4 text-18">
          Blockchain Tracking for Physical Good{" "}
        </h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            For sellers utilizing blockchain technology for physical goods,
            tracking information and proof of delivery will be updated on the
            blockchain, allowing you to verify the shipping progress and
            delivery status in real time.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="p-head-2">4. Delivery Issues</h2>

        <h3 className="p-head-2 ml-4 text-18">Digital Delivery</h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            In the rare event that your digital product has not been transferred
            to your wallet, or if you experience a technical issue, please
            contact our support team immediately. We will work to resolve the
            issue as quickly as possible.
          </li>
        </ul>
        <h3 className="p-head-2 ml-4 text-18">Physical Goods Delivery</h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            If your physical product has not arrived within the estimated
            delivery window, please contact the seller directly for assistance.
            We recommend checking the provided tracking information for updates.
          </li>
          <li className="p-para-2 list-disc leading-5">
            For lost, damaged, or incomplete shipments, please reach out to the
            seller, who will assist you in resolving the issue based on their
            shipping policy.
          </li>
        </ul>
      </div>
      <div>
        <h2 className="p-head-2">5. Order Status and Updates</h2>
        <p className="p-para-2">
          You can track the status of your orders (both digital and physical)
          through your account dashboard on our platform. For digital assets,
          the transaction status will update once the blockchain transaction is
          confirmed. For physical goods, you will receive shipping updates from
          the seller and can track the package using the provided tracking
          number.
        </p>
      </div>
    </section>
  );
};

export default Shipping;

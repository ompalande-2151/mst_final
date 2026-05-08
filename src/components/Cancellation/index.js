import React from "react";

const Cancellation = () => {
  return (
    <section className="container">
      <h2 className="mt-5 text-20 leading-9 wlg:mt-10 wlg:text-[30px] wlg:leading-[48px]">
        MST Blockchain
      </h2>
      <h1 className="text-[28px] font-bold leading-8 wlg:text-[36px] wlg:leading-[68px]">
        Cancellation and Refund Policy
      </h1>
      <p className="mb-3 text-14 leading-[32px] text-[#00000073] wlg:mb-7 wlg:text-20">
        Last updated: 28 April, 2024
      </p>
      <p className="p-para-2">
        At MST Blockchain, we prioritize transparency, security, and fairness in
        all transactions facilitated through our blockchain as well as node
        selling platforms. Please review the following Cancellation and Refund
        policy, applicable to all purchases and transactions made on our
        platform.
      </p>

      <div>
        <h2 className="p-head-2">
          1. Digital Assets, NFT Purchases and Fractional Nodes Purchases{" "}
        </h2>
        <p className="p-para-2">
          Due to the nature of blockchain technology, transactions involving
          digital assets (such as NFTs, tokens, or other digital items) are
          typically irreversible once confirmed on the blockchain. Once a
          purchase or transfer is completed, it becomes a permanent record on
          the blockchain and cannot be modified or undone.
        </p>
        <h3 className="p-head-2 ml-4 text-18">No Refunds on Digital Assets</h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            All sales of digital assets, NFTs, or tokens are final. We do not
            offer refunds, returns, or exchanges for these purchases under any
            circumstances.
          </li>
          <li className="p-para-2 list-disc leading-5">
            Please ensure that you fully understand the product or asset you are
            purchasing before confirming the transaction.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="p-head-2">2. Smart Contract Transactions </h2>
        <p className="p-para-2">
          When interacting with smart contracts on our platform, the terms and
          conditions embedded within the contract will automatically execute as
          coded. As such:
        </p>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Any{" "}
            <span className="font-semibold">service or product provision</span>{" "}
            tied to a smart contract is final once the contract has been
            triggered.
          </li>
          <li className="p-para-2 list-disc leading-5">
            We cannot intervene or reverse smart contract operations after the
            transaction has been confirmed.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="p-head-2">3. Order Cancellation</h2>
        <h3 className="p-head-2 text-16 text-[#555555]">
          Digital Asset Cancellations
        </h3>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Purchases of digital assets and blockchain nodes cannot be cancelled
            once they have been submitted and confirmed on the blockchain.
          </li>
          <li className="p-para-2 list-disc leading-5">
            If you encounter an issue with your purchase, we recommend reaching
            out to the seller or creator for assistance, though they are not
            obligated to issue a refund.ment, based on the transaction value at
            the time of purchase.
          </li>
          <li className="p-para-2 list-disc leading-5">
            Once the transaction is completed, no refunds will be issued.
          </li>
        </ul>
        <h3 className="p-head-2 text-16 text-[#555555]">
          Physical Goods Cancellations
        </h3>

        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            For orders involving physical goods or blockchain nodes (whole or
            fractional), All sales are final. We do not offer refunds, returns,
            or exchanges for these purchases under any circumstances.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="p-head-2">4. Transaction Fees</h2>

        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Please note that{" "}
            <span className="font-semibold">blockchain network fees</span> (gas
            fees) are non-refundable and are required to process any transaction
            on the blockchain.
          </li>
          <li className="p-para-2 list-disc leading-5">
            In cases of refunds, any applicable gas fees or transaction fees
            incurred during the original purchase will not be reimbursed.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="p-head-2">5. Dispute Resolution </h2>
        <p className="p-para-2">
          In the rare event of a dispute regarding your purchase
        </p>
        <ul className="ml-10">
          <li className="p-para-2 list-disc leading-5">
            Please reach out to the seller or service provider directly to
            attempt resolution.
          </li>
          <li className="p-para-2 list-disc leading-5">
            For blockchain-based transactions, our platform does not have the
            ability to reverse transactions, but we are committed to mediating
            between parties to resolve any issues that arise.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Cancellation;

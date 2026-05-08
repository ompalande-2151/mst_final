import { toast } from "react-hot-toast"; // or your toast lib

export const handleBlockChainError = (
  error,
  customMessage = "Transaction failed."
) => {
  console.error("Caught error:", error);

  if (error?.code === 4001) {
    // User rejected transaction
    toast.dismiss();
    toast.error("Transaction rejected by user.");
    return;
  }

  if (error?.name === "BaseError" || error?.walk) {
    // Wagmi / Viem blockchain errors
    const revertError = error.walk(
      (err) => err.name === "ContractFunctionRevertedError"
    );

    if (revertError) {
      const errorName = revertError.data?.errorName ?? "Transaction reverted";
      toast.dismiss();
      toast.error(`Reverted: ${errorName}`);
    } else {
      toast.dismiss();
      toast.error(
        `Blockchain Error: ${
          error.shortMessage || error.message || customMessage
        }`
      );
    }
    return;
  }

  // If unknown error
  toast.dismiss();
  toast.error(`Unknown Error: ${error?.message || customMessage}`);
};

//   if (error instanceof BaseError) {
//         const revertError = error.walk(
//           (err) => err instanceof ContractFunctionRevertedError
//         );
//         if (revertError instanceof ContractFunctionRevertedError) {
//           const errorName = revertError.data?.errorName ?? "";
//           toast.dismiss();
//           toast.error(errorName);
//         } else {
//           toast.dismiss();
//           toast.error(error);
//         }
//       } else {
//         console.error("Error publishing proposal:", error);
//       }

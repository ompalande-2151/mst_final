export const delayRequest = (req) => {
  setTimeout(() => {
    req();
  }, 2000);
};

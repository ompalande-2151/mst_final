// Function to extract plain text from HTML
const extractText = (htmlString) => {
  const temp = document.createElement("div");
  temp.innerHTML = htmlString;
  return temp.textContent || temp.innerText || "";
};

export default extractText;

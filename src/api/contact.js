import axios from 'axios';

const CONTACT_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz3HulDPEJ6-_fcpkxs3ryzAvwOLA5aTxM6KAot-iGl_9zTDLo8ZLgq1qEQYclaI7md/exec";

export const submitContactForm = async (data) => {
  try {
    const response = await axios.post(CONTACT_APPS_SCRIPT_URL, data, {
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Contact API Error:", error);
    throw error;
  }
};

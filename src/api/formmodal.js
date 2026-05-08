import axios from 'axios';

const FORMMODAL_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwGUf4emOff35k_z0zU2Sf6q19uCStE5_dAETIHcWTuXTiaEtyzEbZosk8-P50EyY_E/exec";

export const submitFormModal = async (data) => {
  try {
    const response = await axios.post(FORMMODAL_APPS_SCRIPT_URL, data, {
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
    });
    return response.data;
  } catch (error) {
    console.error("FormModal API Error:", error);
    throw error;
  }
};

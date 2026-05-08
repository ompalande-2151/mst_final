import axios from 'axios';

const CAREER_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyeFpuXUCzvK2ppI5HVHzbbh2nNbgp4l-NKUSFWTqRASLjHgGTk-yHvbyLkXHGXoK2b/exec";

export const submitCareerForm = async (data) => {
  try {
    const response = await axios.post(CAREER_APPS_SCRIPT_URL, data, {
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Career API Error:", error);
    throw error;
  }
};

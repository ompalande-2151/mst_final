import axios from 'axios';

const ENROLL_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyeFpuXUCzvK2ppI5HVHzbbh2nNbgp4l-NKUSFWTqRASLjHgGTk-yHvbyLkXHGXoK2b/exec";

export const submitEnrollForm = async (data) => {
  try {
    const response = await axios.post(ENROLL_APPS_SCRIPT_URL, {
      ...data,
      formType: "Academy Enrollment"
    }, {
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Enroll API Error:", error);
    throw error;
  }
};

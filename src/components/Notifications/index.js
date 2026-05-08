// Notifications.js
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/Slice/User/user";
import { getFCMToken } from "../../firebaseInit";

const Notifications = () => {
  const [isTokenFound, setTokenFound] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    async function tokenFunc() {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        const data = await getFCMToken(setTokenFound);
        if (data) {
          dispatch(setToken(data));
        }
      }
    }
    tokenFunc();
  }, []);

  return <></>;
};

export default Notifications;

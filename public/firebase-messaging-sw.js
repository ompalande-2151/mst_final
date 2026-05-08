importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js"
);

var firebaseConfig = {
  apiKey: "AIzaSyCzZ_-Op7rdoRVznRHmafTzmQMP_FhehXI",
  authDomain: "mst-validator-1df41.firebaseapp.com",
  projectId: "mst-validator-1df41",
  storageBucket: "mst-validator-1df41.firebasestorage.app",
  messagingSenderId: "445659976769",
  appId: "1:445659976769:web:0b43ded1dc6a3b6ba262c0",
  measurementId: "G-SN64WZJ7YZ"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/images/logo/main.png"
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});

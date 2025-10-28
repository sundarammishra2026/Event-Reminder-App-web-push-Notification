import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";


const firebaseConfig = {
  apiKey: "AIzaSyDwo3msu4CHeHgZNh3HZBztm3VfayjjSJw",
  authDomain: "push-notification-projec-21aab.firebaseapp.com",
  projectId: "push-notification-projec-21aab",
  storageBucket: "push-notification-projec-21aab.firebasestorage.app",
  messagingSenderId: "843513264935",
  appId: "1:843513264935:web:a45b46cfb18bf7f6d24702"
};

export const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

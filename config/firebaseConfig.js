// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAcGgA5SU7IVCIyMlmqdHGTa1ESsPEPH_8",
    authDomain: "anket-yap-kazan.firebaseapp.com",
    databaseURL: "https://anket-yap-kazan-default-rtdb.firebaseio.com",
    projectId: "anket-yap-kazan",
    storageBucket: "anket-yap-kazan.appspot.com",
    messagingSenderId: "1044250527730",
    appId: "1:1044250527730:web:744c7238c411df29328d6b",
    measurementId: "G-X07WQFE7BJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, { persistence: getReactNativePersistence(ReactNativeAsyncStorage) });
const firestore = getFirestore(app)

export { auth, firestore }
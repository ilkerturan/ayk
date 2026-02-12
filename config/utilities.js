import { doc, getDoc } from "firebase/firestore";
import { auth, firestore } from "./firebaseConfig";

export const redirectProfile = async ({ navigation }) => {
    const user = auth.currentUser;
    const docRef = doc(firestore, "users", user.uid);
    const docSnap = await getDoc(docRef);
    const data = docSnap.data(); // Fetch your data here

    if (user && !data) {
        console.log("Redirect!!!");
        navigation.navigate("Profil Ayarlarım")
    }
};
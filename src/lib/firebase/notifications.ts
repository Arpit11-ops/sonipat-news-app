import Constants, { ExecutionEnvironment } from "expo-constants";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "./config";

const isExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

export async function registerForPushNotificationsAsync(userId: string) {
    if (isExpoGo) {
        console.warn(
            "Push notifications are not supported in Expo Go (SDK 53+). " +
            "Use a Development Build to test remote notifications."
        );
        return;
    }

    try {
        // Dynamic require to prevent crash in Expo Go on import
        const Notifications = require("expo-notifications");

        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== "granted") {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }

        if (finalStatus !== "granted") {
            console.log("Failed to get push token for push notification!");
            return;
        }

        const token = (await Notifications.getExpoPushTokenAsync()).data;

        // Save token to Firestore
        const userRef = doc(db, "users", userId);
        await setDoc(userRef, {
            fcmToken: token,
            lastTokenUpdate: serverTimestamp(),
        }, { merge: true });

        return token;
    } catch (error) {
        console.error("Error registering for push notifications:", error);
    }
}

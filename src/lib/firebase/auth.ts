import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    User
} from "firebase/auth";
import { auth } from "./config";

export const signIn = (email: string, pass: string) =>
    signInWithEmailAndPassword(auth, email, pass);

export const signUp = (email: string, pass: string) =>
    createUserWithEmailAndPassword(auth, email, pass);

export const signOut = () => firebaseSignOut(auth);

export const subscribeToAuthChanges = (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
};

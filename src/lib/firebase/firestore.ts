import {
    doc,
    setDoc,
    getDoc,
    collection,
    query,
    getDocs,
    deleteDoc,
    serverTimestamp
} from "firebase/firestore";
import { db } from "./config";
import type { NewsStory } from "../../types/wordpress";

const BOOKMARKS_COLLECTION = "bookmarks";
const PREFERENCES_COLLECTION = "preferences";

export const syncBookmarksToFirestore = async (userId: string, bookmarks: NewsStory[]) => {
    const userBookmarksRef = doc(db, BOOKMARKS_COLLECTION, userId);
    await setDoc(userBookmarksRef, {
        items: bookmarks,
        updatedAt: serverTimestamp()
    });
};

export const getBookmarksFromFirestore = async (userId: string): Promise<NewsStory[]> => {
    const userBookmarksRef = doc(db, BOOKMARKS_COLLECTION, userId);
    const docSnap = await getDoc(userBookmarksRef);

    if (docSnap.exists()) {
        return docSnap.data().items as NewsStory[];
    }
    return [];
};

export const syncPreferencesToFirestore = async (userId: string, categories: string[]) => {
    const userPrefsRef = doc(db, PREFERENCES_COLLECTION, userId);
    await setDoc(userPrefsRef, {
        categories,
        updatedAt: serverTimestamp()
    });
};

export const getPreferencesFromFirestore = async (userId: string): Promise<string[]> => {
    const userPrefsRef = doc(db, PREFERENCES_COLLECTION, userId);
    const docSnap = await getDoc(userPrefsRef);

    if (docSnap.exists()) {
        return docSnap.data().categories as string[];
    }
    return [];
};

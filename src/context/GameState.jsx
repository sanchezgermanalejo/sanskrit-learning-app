import React, { createContext, useContext, useState, useEffect } from 'react';

const GameStateContext = createContext();

export const useGameState = () => useContext(GameStateContext);

import { userDb } from '../data/userDb';
import { auth, db } from '../firebase';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, onSnapshot } from 'firebase/firestore';

export const GameStateProvider = ({ children }) => {
    // Auth
    const [user, setUser] = useState(null); // Full user object from DB
    const [loading, setLoading] = useState(true);

    // Engagement Stats (Derived from user or default)
    const [xp, setXp] = useState(0);
    const [hearts, setHearts] = useState(5);
    const [streak, setStreak] = useState(1);
    const [gems, setGems] = useState(0);

    // Settings
    const [language, setLanguage] = useState(null);

    // Initialize Auth Listener
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // User is signed in, get/create user document
                const userRef = doc(db, "users", firebaseUser.uid);

                // Subscribe to real-time updates of the user profile
                // This replaces "getUser" and manual "updateProgress" usage for state syncing
                const unsubDoc = onSnapshot(userRef, (docSnap) => {
                    if (docSnap.exists()) {
                        const userData = docSnap.data();
                        setUser({
                            ...userData,
                            uid: firebaseUser.uid,
                            email: firebaseUser.email
                        });
                    } else {
                        // Doc doesn't exist yet (e.g. first login before creation is complete)
                        // This might happen briefly during creation
                    }
                });

                return () => unsubDoc();
            } else {
                // User is signed out
                setUser(null);
                setXp(0);
                setHearts(5);
                setStreak(1);
                setGems(0);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Actions
    const login = async (email, password) => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            return { success: true };
        } catch (error) {
            let errorMsg = error.code;
            if (error.code === 'auth/invalid-credential') errorMsg = 'INVALID_CREDENTIAL';
            if (error.code === 'auth/user-not-found') errorMsg = 'USER_NOT_FOUND';
            if (error.code === 'auth/wrong-password') errorMsg = 'WRONG_PASSWORD';
            return { success: false, error: errorMsg };
        }
    };

    const signup = async (email, password, username) => {
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            // Create user doc
            const newUser = {
                username: username || 'User',
                email,
                xp: 0,
                hearts: 5,
                streak: 1,
                gems: 0,
                pathProgress: [],
                createdAt: new Date().toISOString()
            };
            await setDoc(doc(db, "users", cred.user.uid), newUser);
            return { success: true };
        } catch (error) {
            let errorMsg = error.code;
            if (error.code === 'auth/email-already-in-use') errorMsg = 'EMAIL_ALREADY_IN_USE';
            if (error.code === 'auth/weak-password') errorMsg = 'WEAK_PASSWORD';
            return { success: false, error: errorMsg };
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            return { success: true };
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    // Helper to update both State and DB
    const updateStats = async (updates) => {
        if (!user || !user.uid) return;

        // Optimistic update for UI speed (partially handled by local state atoms)
        // But Firestore listener will eventually sync it back.
        const userRef = doc(db, "users", user.uid);

        // Calculate new values for DB if they depend on old ones 
        // (Like XP needing increment). 
        // Ideally we use Firestore 'increment' but for now:
        const currentData = await getDoc(userRef);
        if (!currentData.exists()) return;

        const current = currentData.data();

        const finalUpdates = {};
        if (updates.xp !== undefined) finalUpdates.xp = (current.xp || 0) + updates.xp;
        if (updates.hearts !== undefined) finalUpdates.hearts = updates.hearts;
        if (updates.pathProgress) finalUpdates.pathProgress = updates.pathProgress;

        await updateDoc(userRef, finalUpdates);
    };

    const addXp = (amount) => {
        // Optimistic update for immediate feedback
        setXp(prev => prev + amount);
        updateStats({ xp: amount }); // This fn logic above adds to current
    };

    const loseHeart = () => {
        const newHearts = Math.max(0, hearts - 1);
        setHearts(newHearts);
        updateStats({ hearts: newHearts });
    };

    const refillHearts = () => {
        setHearts(5);
        updateStats({ hearts: 5 });
    };

    return (
        <GameStateContext.Provider value={{
            xp,
            hearts,
            streak,
            gems,
            addXp,
            loseHeart,
            refillHearts,
            language,
            setLanguage,
            user,
            loading,
            login,
            signup,
            logout
        }}>
            {children}
        </GameStateContext.Provider>
    );
};

import React, { createContext, useContext, useState, useEffect } from 'react';

const GameStateContext = createContext();

export const useGameState = () => useContext(GameStateContext);

import { userDb } from '../data/userDb';

export const GameStateProvider = ({ children }) => {
    // Auth
    const [user, setUser] = useState(null); // Full user object from DB

    // Engagement Stats (Derived from user or default)
    const [xp, setXp] = useState(0);
    const [hearts, setHearts] = useState(5);
    const [streak, setStreak] = useState(1);
    const [gems, setGems] = useState(0);

    // Settings
    const [language, setLanguage] = useState(null);

    // Sync state when user changes
    useEffect(() => {
        if (user) {
            setXp(user.xp);
            setHearts(user.hearts);
            setStreak(user.streak);
            setGems(user.gems);
        }
    }, [user]);

    // Actions
    const login = (email, username) => {
        let dbUser = userDb.getUser(email);

        if (!dbUser) {
            // Create new user if not exists
            const nameToUse = username || email.split('@')[0];
            dbUser = userDb.createUser(email, nameToUse);
        } else if (username && dbUser.username !== username) {
            // Optional: Update username if they logged in with a different one? 
            // For now, let's just use the existing one to avoid confusion, or we could update it.
            // Let's keep existing logic simple: Login gets the user.
        }

        setUser(dbUser);
    };

    const logout = () => {
        setUser(null);
        setXp(0);
        setLanguage(null);
    };

    // Helper to update both State and DB
    const updateStats = (updates) => {
        if (!user) return;

        // Update local state
        if (updates.xp !== undefined) setXp(prev => prev + updates.xp);
        if (updates.hearts !== undefined) setHearts(updates.hearts);

        // Calculate new values for DB
        const newUserState = {
            ...user,
            xp: updates.xp !== undefined ? user.xp + updates.xp : user.xp,
            hearts: updates.hearts !== undefined ? updates.hearts : user.hearts
            // Add other stats as needed
        };

        // Update DB
        userDb.updateProgress(user.email, updates);

        // Update current user reference so useEffect triggers if needed, 
        // though we are managing individual stats states for UI performance.
        // Actually, let's verify if we need to sync back to 'user' object.
        // For simple app, simply updating the DB and the local state atoms is enough.
        // setXp/Hearts etc are already updated above.
    };

    const addXp = (amount) => {
        // Optimistic update
        setXp(prev => prev + amount);
        userDb.updateProgress(user.email, { xp: xp + amount });
    };

    const loseHeart = () => {
        const newHearts = Math.max(0, hearts - 1);
        setHearts(newHearts);
        userDb.updateProgress(user.email, { hearts: newHearts });
    };

    const refillHearts = () => {
        setHearts(5);
        userDb.updateProgress(user.email, { hearts: 5 });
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
            login,
            logout
        }}>
            {children}
        </GameStateContext.Provider>
    );
};

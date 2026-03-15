// Simulated Database using LocalStorage
const DB_KEY = 'sanskrit_app_users';

const getDb = () => {
    const db = localStorage.getItem(DB_KEY);
    return db ? JSON.parse(db) : {};
};

const saveDb = (data) => {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
};

export const userDb = {
    // Check if user exists
    getUser: (email) => {
        const db = getDb();
        return db[email] || null;
    },

    // Create or Update user
    createUser: (email, username, password) => {
        const db = getDb();
        if (db[email]) {
            return db[email];
        }

        const newUser = {
            email,
            username,
            password, // NOTE: Stored in plain text for this local dev version
            xp: 0,
            hearts: 5,
            streak: 1,
            gems: 0,
            pathProgress: [], // { levelId: 1, status: 'completed' }
            createdAt: new Date().toISOString()
        };

        db[email] = newUser;
        saveDb(db);
        return newUser;
    },

    // Verify credentials
    verifyUser: (email, password) => {
        const db = getDb();
        const user = db[email];
        if (!user) return { success: false, error: 'USER_NOT_FOUND' };
        if (user.password !== password) return { success: false, error: 'WRONG_PASSWORD' };
        return { success: true, user };
    },

    // Save user progress
    updateProgress: (email, updates) => {
        const db = getDb();
        if (!db[email]) return null;

        db[email] = { ...db[email], ...updates };
        saveDb(db);
        return db[email];
    }
};

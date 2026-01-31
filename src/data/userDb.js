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
    createUser: (email, username) => {
        const db = getDb();
        if (db[email]) {
            // User exists, update username if provided specially
            return db[email];
        }

        const newUser = {
            email,
            username,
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

    // Save user progress
    updateProgress: (email, updates) => {
        const db = getDb();
        if (!db[email]) return null;

        db[email] = { ...db[email], ...updates };
        saveDb(db);
        return db[email];
    }
};

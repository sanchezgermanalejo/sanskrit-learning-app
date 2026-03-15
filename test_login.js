// Simulate LocalStorage
const store = {};
global.localStorage = {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value; }
};

// Import code logic (simplified copy since we don't have imports in node script easily without setup)
const DB_KEY = 'sanskrit_app_users';

const getDb = () => {
    const db = localStorage.getItem(DB_KEY);
    return db ? JSON.parse(db) : {};
};

const saveDb = (data) => {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
};

const userDb = {
    getUser: (email) => {
        const db = getDb();
        return db[email] || null;
    },
    createUser: (email, username, password) => {
        const db = getDb();
        if (db[email]) return db[email];
        const newUser = { email, username, password, xp: 0 };
        db[email] = newUser;
        saveDb(db);
        return newUser;
    },
    verifyUser: (email, password) => {
        const db = getDb();
        const user = db[email];
        // Mirroring exact logic from userDb.js (post-fix)
        if (!user) return { success: false, error: 'USER_NOT_FOUND' };
        if (user.password !== password) return { success: false, error: 'WRONG_PASSWORD' };
        return { success: true, user };
    }
};

const login = (email, password, username) => {
    console.log(`Attempting login: Email="${email}", Pass="${password}", User="${username}"`);
    let dbUser = userDb.getUser(email);

    if (!dbUser) {
        if (!username) {
            return { success: false, error: 'USERNAME_REQUIRED' };
        }
        dbUser = userDb.createUser(email, username, password);
        return { success: true, user: dbUser, message: "User Created" };
    } else {
        const result = userDb.verifyUser(email, password);
        if (result.success) {
            return { success: true, user: result.user, message: "Login Success" };
        } else {
            return { success: false, error: result.error };
        }
    }
};

// --- TESTS ---

console.log("--- Test 1: New User, No Username ---");
const res1 = login("test@example.com", "1234", "");
console.log(res1);

console.log("\n--- Test 2: New User, With Username ---");
const res2 = login("test@example.com", "1234", "TestUser");
console.log(res2);

console.log("\n--- Test 3: Existing User, Correct Password ---");
const res3 = login("test@example.com", "1234", ""); // Username ignored
console.log(res3);

console.log("\n--- Test 4: Existing User, Wrong Password ---");
const res4 = login("test@example.com", "wrong", "");
console.log(res4);

console.log("\n--- Test 5: Existing User, Space/Case Issues (Simulating bug) ---");
const res5 = login("test@example.com ", "1234", ""); // Trailing space
// userDb.getUser("test@example.com ") will fail to find "test@example.com"
console.log(res5); // Should probably return USERNAME_REQUIRED or make a new user if we provided one

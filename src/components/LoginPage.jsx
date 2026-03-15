import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const LoginPage = ({ onLogin, onSignup, texts }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !email.includes('@')) {
            setError(texts.errors.INVALID_EMAIL);
            return;
        }
        if (!password.trim() || password.length < 4) {
            setError(texts.errors.PASSWORD_TOO_SHORT);
            return;
        }

        let result;
        if (isSignUp) {
            result = await onSignup(email, password, username);
        } else {
            result = await onLogin(email, password);
        }

        if (result && !result.success) {
            setError(texts.errors[result.error] || result.error);
        }
    };

    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            // Check if user doc exists, if not create it
            const userRef = doc(db, "users", user.uid);
            const userSnap = await getDoc(userRef);

            if (!userSnap.exists()) {
                await setDoc(userRef, {
                    username: user.displayName || 'User',
                    email: user.email,
                    xp: 0,
                    hearts: 5,
                    streak: 1,
                    gems: 0,
                    pathProgress: [],
                    createdAt: new Date().toISOString()
                });
            }

            // onLogin prop usually not needed if we rely on auth listener in GameState
            // but if the parent component uses it for navigation, we call it.
            // However, the parent App.jsx likely reacts to 'user' state change from context.
            // Let's check if onLogin expects args. It was passed `login` from context.
            // The context `login` function we updated returns a promise/result.
            // But here we bypassed context `login` for Google. 
            // We should probably redirect or let the Auth Listener in GameState handle the state update.

        } catch (error) {
            console.error(error);
            setError("Google Login Failed: " + error.message);
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (
        <div className="container" style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center'
        }}>
            <form
                onSubmit={handleSubmit}
                className="glass-panel"
                style={{
                    padding: '3rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    width: '100%',
                    maxWidth: 400
                }}
            >
                <div>
                    <h1 style={{ marginBottom: '0.5rem', color: 'var(--color-accent-gold)' }}>
                        {texts.loginTitle}
                    </h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                        {texts.loginSubtitle}
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={isGoogleLoading}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            background: 'white',
                            color: '#333',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '12px 16px',
                            fontSize: '1rem',
                            fontWeight: '500',
                            cursor: isGoogleLoading ? 'not-allowed' : 'pointer',
                            marginBottom: '0.5rem',
                            opacity: isGoogleLoading ? 0.7 : 1,
                            transition: 'all 0.2s'
                        }}
                    >
                        {isGoogleLoading ? (
                            <span>Logging in...</span>
                        ) : (
                            <>
                                <svg width="20" height="20" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                Continue with Google
                            </>
                        )}
                    </button>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        color: 'var(--color-text-muted)',
                        fontSize: '0.875rem',
                        margin: '0.5rem 0'
                    }}>
                        <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
                        or
                        <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
                    </div>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setError('');
                        }}
                        placeholder={texts.emailPlaceholder}
                        style={{
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '1px solid var(--glass-border)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'var(--color-text-main)',
                            fontSize: '1rem',
                            outline: 'none'
                        }}
                    />

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            setError('');
                        }}
                        placeholder={texts.passwordPlaceholder}
                        style={{
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '1px solid var(--glass-border)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'var(--color-text-main)',
                            fontSize: '1rem',
                            outline: 'none'
                        }}
                    />

                    {isSignUp && (
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                setError('');
                            }}
                            placeholder={texts.usernamePlaceholder}
                            style={{
                                padding: '12px 16px',
                                borderRadius: '8px',
                                border: '1px solid var(--glass-border)',
                                background: 'rgba(255, 255, 255, 0.1)',
                                color: 'var(--color-text-main)',
                                fontSize: '1rem',
                                outline: 'none'
                            }}
                        />
                    )}

                    {error && (
                        <div style={{
                            color: '#ff6b6b',
                            fontSize: '0.875rem',
                            background: 'rgba(255, 107, 107, 0.1)',
                            padding: '8px',
                            borderRadius: '4px',
                            marginTop: '0.5rem'
                        }}>
                            {error}
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', marginTop: '1rem' }}
                >
                    {isSignUp ? texts.signupButton : texts.loginButton}
                </button>
                
                <button
                    type="button"
                    onClick={() => {
                        setIsSignUp(!isSignUp);
                        setError('');
                    }}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-accent-gold)',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                        marginTop: '0.5rem',
                        fontSize: '0.9rem'
                    }}
                >
                    {isSignUp ? texts.toggleToLogin : texts.toggleToSignUp}
                </button>
            </form>
        </div>
    );
};

export default LoginPage;

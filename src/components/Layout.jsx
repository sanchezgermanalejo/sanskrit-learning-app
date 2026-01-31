import React from 'react';
import { useGameState } from '../context/GameState';

const Layout = ({ children, onStart, texts }) => {
    const { user, logout } = useGameState();
    const btnText = texts ? texts.startButton : "Start Learning";

    return (
        <div className="layout">
            <nav className="glass-panel" style={{
                position: 'fixed',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: 1000,
                padding: '0.75rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 100
            }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-accent-gold)' }}>
                    SANSKRIT<span style={{ color: 'var(--color-text-main)' }}>FLOW</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    {user && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                                width: 36,
                                height: 36,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #ffd700, #ffb700)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#1a0b2e',
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}>
                                {(user.username || user.email).charAt(0).toUpperCase()}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', fontWeight: 700 }}>
                                    {user.username}
                                </span>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                    {user.email}
                                </span>
                                <button
                                    onClick={logout}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#ff6b6b',
                                        fontSize: '0.75rem',
                                        cursor: 'pointer',
                                        padding: '2px 0 0 0',
                                        textDecoration: 'none'
                                    }}
                                >
                                    Log out
                                </button>
                            </div>
                        </div>
                    )}

                    {!user && (
                        <button className="btn-primary" onClick={onStart} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                            {btnText}
                        </button>
                    )}
                </div>
            </nav>
            <main style={{ paddingTop: 100, minHeight: '100vh' }}>
                {children}
            </main>
        </div>
    );
};

export default Layout;

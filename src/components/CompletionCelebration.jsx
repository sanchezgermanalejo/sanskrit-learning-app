import React from 'react';

const CompletionCelebration = ({ onContinue, xpEarned = 15 }) => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            animation: 'fadeIn 0.3s ease'
        }}>
            <div className="glass-panel" style={{
                textAlign: 'center',
                padding: '3rem 4rem',
                maxWidth: 500,
                animation: 'scaleIn 0.5s ease',
                border: '3px solid var(--color-accent-gold)',
                boxShadow: '0 0 50px rgba(255, 215, 0, 0.4)'
            }}>
                <div style={{
                    fontSize: '5rem',
                    marginBottom: '1rem',
                    animation: 'bounce 1s ease infinite'
                }}>
                    🎉
                </div>
                <h1 style={{
                    color: 'var(--color-accent-gold)',
                    fontSize: '2.5rem',
                    marginBottom: '1rem',
                    textShadow: '0 0 20px rgba(255, 215, 0, 0.5)'
                }}>
                    Lesson Complete!
                </h1>
                <p style={{
                    color: 'var(--color-text-main)',
                    fontSize: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    You earned <span style={{
                        color: 'var(--color-accent-gold)',
                        fontWeight: 'bold',
                        fontSize: '1.8rem'
                    }}>+{xpEarned} XP</span>
                </p>
                <button
                    className="btn-primary"
                    onClick={onContinue}
                    style={{
                        padding: '1rem 2rem',
                        fontSize: '1.2rem'
                    }}
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

export default CompletionCelebration;

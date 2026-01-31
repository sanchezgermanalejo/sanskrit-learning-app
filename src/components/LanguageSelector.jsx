import React from 'react';

const LanguageSelector = ({ onSelect }) => {
    return (
        <div className="container" style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center'
        }}>
            <h1 style={{
                marginBottom: '3rem',
                background: 'linear-gradient(to right, #fff, #ffd700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '2.5rem'
            }}>
                Choose your language<br />
                <span style={{ fontSize: '2rem', opacity: 0.8 }}>Elige tu idioma</span>
            </h1>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {/* Spanish Option */}
                <button
                    onClick={() => onSelect('es')}
                    className="glass-panel"
                    style={{
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                        minWidth: 200,
                        border: '2px solid transparent'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-accent-gold)'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
                >
                    <span style={{ fontSize: '4rem', marginBottom: '1rem' }}>🇪🇸</span>
                    <h2 style={{ color: 'var(--color-text-main)' }}>Español</h2>
                </button>

                {/* English Option */}
                <button
                    onClick={() => onSelect('en')}
                    className="glass-panel"
                    style={{
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                        minWidth: 200,
                        border: '2px solid transparent'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-accent-gold)'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
                >
                    <span style={{ fontSize: '4rem', marginBottom: '1rem' }}>🇺🇸</span>
                    <h2 style={{ color: 'var(--color-text-main)' }}>English</h2>
                </button>
            </div>
        </div>
    );
};

export default LanguageSelector;

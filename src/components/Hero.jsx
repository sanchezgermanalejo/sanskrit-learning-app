import React from 'react';

const Hero = ({ onStart, texts }) => {
    if (!texts) return null;
    return (
        <div className="container" style={{
            textAlign: 'center',
            height: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <h1 style={{
                fontSize: '4rem',
                marginBottom: '1rem',
                background: 'linear-gradient(to right, #fff, #ffd700)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.3))'
            }}>
                {texts.heroTitle}
            </h1>
            <p style={{
                fontSize: '1.25rem',
                maxWidth: 600,
                margin: '0 auto 2rem',
                color: 'var(--color-text-muted)'
            }}>
                {texts.heroSubtitle}
            </p>
            <button className="btn-primary" onClick={onStart} style={{ fontSize: '1.2rem', padding: '16px 32px' }}>
                {texts.startButton}
            </button>

            <div style={{ marginTop: '4rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
                <div className="glass-panel" style={{ padding: '1.5rem', width: 200 }}>
                    <h3 style={{ color: 'var(--color-accent-gold)' }}>50+</h3>
                    <p>{texts.features.lessons}</p>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', width: 200 }}>
                    <h3 style={{ color: 'var(--color-accent-gold)' }}>Ai</h3>
                    <p>{texts.features.ai}</p>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', width: 200 }}>
                    <h3 style={{ color: 'var(--color-accent-gold)' }}>Daily</h3>
                    <p>{texts.features.practice}</p>
                </div>
            </div>
        </div>
    );
};

export default Hero;

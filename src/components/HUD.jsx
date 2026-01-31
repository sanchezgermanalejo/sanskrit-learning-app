import React from 'react';
import { useGameState } from '../context/GameState';

const HUD = () => {
    const { xp, hearts, streak } = useGameState();

    return (
        <div className="glass-panel" style={{
            position: 'fixed',
            top: 10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '95%',
            maxWidth: 600,
            padding: '8px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000, // Above everything
            borderRadius: 12,
            background: 'rgba(26, 11, 46, 0.8)' // Slightly darker for readability
        }}>
            {/* Streak */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: '1.2rem' }}>🔥</span>
                <span style={{ fontWeight: 'bold', color: '#ff9600' }}>{streak}</span>
            </div>

            {/* XP */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: '1.2rem' }}>💎</span>
                <span style={{ fontWeight: 'bold', color: '#33ccff' }}>{xp}</span>
            </div>

            {/* Hearts */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: '1.2rem' }}>❤️</span>
                <span style={{ fontWeight: 'bold', color: '#ff3366' }}>{hearts}</span>
            </div>
        </div>
    );
};

export default HUD;

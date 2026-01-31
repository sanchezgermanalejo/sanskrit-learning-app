import React from 'react';

const LevelNode = ({ level, onClick, language }) => {
    const { status, position, type, title, description } = level;
    const lang = language || 'en';

    // Styles based on status
    const isLocked = status === 'locked';
    const isCurrent = status === 'current';
    const isCompleted = status === 'completed';

    const baseSize = 70;

    // Get translated title
    const displayTitle = typeof title === 'object' ? (title[lang] || title['en']) : title;
    const displayDesc = typeof description === 'object' ? (description[lang] || description['en']) : description;

    return (
        <div
            onClick={() => !isLocked && onClick(level)}
            style={{
                position: 'absolute',
                left: `${position.x}%`,
                top: `${position.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 2,
                cursor: isLocked ? 'not-allowed' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}
        >
            <div style={{
                width: baseSize,
                height: baseSize,
                borderRadius: '50%',
                background: isLocked ? '#2d1b4e' : 'var(--color-bg-deep)',
                border: isCurrent
                    ? '4px solid var(--color-accent-gold)'
                    : isCompleted
                        ? '4px solid var(--color-accent-magenta)'
                        : '4px solid #4a3b69',
                boxShadow: isCurrent
                    ? '0 0 20px var(--color-accent-gold), inset 0 0 10px var(--color-accent-gold)'
                    : isCompleted
                        ? '0 0 15px var(--color-accent-magenta)'
                        : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                opacity: isLocked ? 0.6 : 1
            }}>
                {isCompleted && (
                    <span style={{ fontSize: '1.5rem', color: 'var(--color-accent-magenta)' }}>★</span>
                )}
                {isCurrent && (
                    <span style={{ fontSize: '1.5rem', color: 'var(--color-accent-gold)' }}>►</span>
                )}
                {isLocked && (
                    <span style={{ fontSize: '1.2rem', color: '#666' }}>🔒</span>
                )}
            </div>

            {/* Label */}
            <div className="glass-panel" style={{
                marginTop: 10,
                padding: '8px 16px',
                fontSize: '0.9rem',
                fontWeight: '600',
                opacity: isLocked ? 0.5 : 1,
                pointerEvents: 'none',
                textAlign: 'center',
                minWidth: '120px'
            }}>
                {displayTitle}
            </div>

            {/* Description */}
            <div style={{
                marginTop: 5,
                fontSize: '0.7rem',
                color: 'var(--color-text-muted)',
                opacity: isLocked ? 0.4 : 0.7,
                pointerEvents: 'none',
                textAlign: 'center'
            }}>
                {displayDesc}
            </div>
        </div>
    );
};

export default LevelNode;

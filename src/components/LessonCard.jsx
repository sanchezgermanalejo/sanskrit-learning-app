import React, { useState } from 'react';
import { playDevanagariAudio } from '../utils/audio';

const LessonCard = ({ data, onNext, onPrev, language }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const lang = language || 'en';

    // Reset flip when data changes
    React.useEffect(() => {
        setIsFlipped(false);
    }, [data]);

    if (!data) return <div>Loading...</div>;

    const description = typeof data.description === 'object'
        ? (data.description[lang] || data.description['en'])
        : data.description;

    const handlePlayAudio = (e) => {
        e.stopPropagation(); // Prevent card flip
        playDevanagariAudio(data.symbol);
    };

    return (
        <div className="container" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '80vh'
        }}>
            <div
                onClick={() => setIsFlipped(!isFlipped)}
                style={{
                    perspective: 1000,
                    width: 300,
                    height: 400,
                    cursor: 'pointer'
                }}
            >
                <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.6s',
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)'
                }}>
                    {/* Front */}
                    <div className="glass-panel" style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid var(--color-accent-gold)',
                        boxShadow: '0 0 30px rgba(255, 215, 0, 0.2)'
                    }}>
                        <h2 style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>Tap each side</h2>
                        <div style={{
                            fontSize: '8rem',
                            fontFamily: 'var(--font-sanskrit)',
                            color: 'var(--color-text-main)',
                            textShadow: '0 0 20px rgba(255, 255, 255, 0.5)'
                        }}>
                            {data.symbol}
                        </div>
                        <button 
                            className="glass-panel" 
                            onClick={handlePlayAudio} 
                            style={{ 
                                marginTop: '1rem', 
                                padding: '10px 20px', 
                                border: '1px solid var(--color-accent-gold)',
                                cursor: 'pointer' 
                            }}>
                            🔊 {lang === 'es' ? 'Escuchar' : 'Listen'}
                        </button>
                        <p style={{ marginTop: '2rem', color: 'var(--color-text-muted)' }}>Tap to reveal</p>
                    </div>

                    {/* Back */}
                    <div className="glass-panel" style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(45, 27, 78, 0.95)'
                    }}>
                        <h2 style={{ fontSize: '4rem', color: 'var(--color-accent-gold)' }}>{data.pronunciation}</h2>
                        
                        <button 
                            className="glass-panel" 
                            onClick={handlePlayAudio} 
                            style={{ 
                                marginTop: '1rem', 
                                padding: '10px 20px', 
                                border: '1px solid var(--color-accent-gold)',
                                cursor: 'pointer' 
                            }}>
                            🔊 {lang === 'es' ? 'Escuchar' : 'Listen'}
                        </button>

                        <p style={{ marginTop: '2rem', textAlign: 'center', padding: '0 1rem', color: 'var(--color-text-main)', fontSize: '1.2rem' }}>
                            {description}
                        </p>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem' }}>
                <button
                    className="glass-panel"
                    onClick={onPrev}
                    disabled={!onPrev}
                    style={{
                        padding: '12px 24px',
                        color: 'var(--color-text-main)',
                        cursor: onPrev ? 'pointer' : 'not-allowed',
                        border: '1px solid var(--color-text-muted)',
                        opacity: onPrev ? 1 : 0.5
                    }}>
                    Previous
                </button>
                <button
                    className="btn-primary"
                    onClick={onNext}
                    style={{ padding: '12px 36px' }}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default LessonCard;

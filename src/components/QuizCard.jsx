import React, { useState } from 'react';
import { useGameState } from '../context/GameState';
import { playDevanagariAudio } from '../utils/audio';

const QuizCard = ({ data, onNext, onPrev, language }) => {
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const { loseHeart } = useGameState();
    const lang = language || 'en';

    // Reset on data change
    React.useEffect(() => {
        setSelectedAnswer(null);
        setShowFeedback(false);
    }, [data]);

    if (!data) return <div>Loading...</div>;

    const question = typeof data.question === 'object'
        ? (data.question[lang] || data.question['en'])
        : data.question;

    const explanation = typeof data.explanation === 'object'
        ? (data.explanation[lang] || data.explanation['en'])
        : data.explanation;

    const handleAnswerSelect = (index) => {
        setSelectedAnswer(index);
        setShowFeedback(true);

        // Lose heart if wrong answer
        if (index !== data.correct) {
            loseHeart();
        }
    };

    const isCorrect = selectedAnswer === data.correct;

    return (
        <div className="container" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '80vh',
            padding: '20px'
        }}>
            <div className="glass-panel" style={{
                width: '100%',
                maxWidth: 600,
                padding: '3rem 2rem',
                border: '2px solid var(--color-accent-purple)',
                boxShadow: '0 0 30px rgba(138, 43, 226, 0.2)'
            }}>
                <h2 style={{
                    color: 'var(--color-text-main)',
                    marginBottom: '1rem',
                    fontSize: '1.8rem',
                    textAlign: 'center'
                }}>
                    {question}
                </h2>

                {data.type === 'listening_quiz' && (
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <button 
                            className="glass-panel" 
                            onClick={() => playDevanagariAudio(data.targetSymbol)}
                            style={{
                                fontSize: '2rem',
                                padding: '1rem 3rem',
                                border: '2px solid var(--color-accent-gold)',
                                cursor: 'pointer',
                                background: 'rgba(255, 215, 0, 0.1)'
                            }}
                        >
                            🔊 {lang === 'es' ? 'Reproducir' : 'Play'}
                        </button>
                    </div>
                )}

                <div style={{
                    display: 'grid',
                    gap: '1rem',
                    marginBottom: '2rem'
                }}>
                    {data.options.map((option, index) => {
                        let backgroundColor = 'rgba(45, 27, 78, 0.5)';
                        let borderColor = 'var(--color-text-muted)';
                        let transform = 'scale(1)';

                        if (showFeedback) {
                            if (index === data.correct) {
                                backgroundColor = 'rgba(0, 255, 127, 0.2)';
                                borderColor = '#00ff7f';
                            } else if (index === selectedAnswer && !isCorrect) {
                                backgroundColor = 'rgba(255, 69, 58, 0.2)';
                                borderColor = '#ff4539';
                            }
                        } else if (selectedAnswer === index) {
                            transform = 'scale(0.98)';
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => !showFeedback && handleAnswerSelect(index)}
                                disabled={showFeedback}
                                className="glass-panel"
                                style={{
                                    padding: '1.5rem',
                                    fontSize: '1.5rem',
                                    fontFamily: 'var(--font-sanskrit)',
                                    color: 'var(--color-text-main)',
                                    border: `2px solid ${borderColor}`,
                                    background: backgroundColor,
                                    cursor: showFeedback ? 'default' : 'pointer',
                                    transition: 'all 0.3s ease',
                                    transform: transform
                                }}
                            >
                                {option}
                            </button>
                        );
                    })}
                </div>

                {showFeedback && (
                    <div style={{
                        padding: '1.5rem',
                        borderRadius: '12px',
                        background: isCorrect
                            ? 'rgba(0, 255, 127, 0.15)'
                            : 'rgba(255, 69, 58, 0.15)',
                        border: `2px solid ${isCorrect ? '#00ff7f' : '#ff4539'}`,
                        marginBottom: '1rem',
                        animation: 'slideIn 0.3s ease'
                    }}>
                        <h3 style={{
                            color: isCorrect ? '#00ff7f' : '#ff4539',
                            marginBottom: '0.5rem',
                            fontSize: '1.4rem'
                        }}>
                            {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                        </h3>
                        <p style={{
                            color: 'var(--color-text-main)',
                            fontSize: '1.1rem',
                            margin: 0
                        }}>
                            {explanation}
                        </p>
                    </div>
                )}
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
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
                    disabled={!showFeedback}
                    style={{
                        padding: '12px 36px',
                        opacity: showFeedback ? 1 : 0.5,
                        cursor: showFeedback ? 'pointer' : 'not-allowed'
                    }}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default QuizCard;

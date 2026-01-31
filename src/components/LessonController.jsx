import React, { useState } from 'react';
import LessonCard from './LessonCard';
import QuizCard from './QuizCard';
import { lessonContent } from '../data/lessonContent';

const LessonController = ({ levelId, onComplete, language }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const content = lessonContent[levelId] || [];

    const currentCard = content[currentIndex];

    const handleNext = () => {
        if (currentIndex < content.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            // Lesson Complete
            onComplete(levelId);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    if (content.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: 100 }}>
                <h2>Content coming soon!</h2>
                <button className="btn-primary" onClick={() => onComplete(levelId)}>Back</button>
            </div>
        );
    }

    // Determine which card component to render
    const CardComponent = currentCard?.type === 'quiz' ? QuizCard : LessonCard;

    return (
        <div>
            {/* Progress Bar */}
            <div style={{
                position: 'fixed',
                top: 80,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: 600,
                height: 8,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: 4,
                overflow: 'hidden'
            }}>
                <div style={{
                    height: '100%',
                    width: `${((currentIndex + 1) / content.length) * 100}%`,
                    background: 'var(--color-accent-gold)',
                    transition: 'width 0.3s ease'
                }} />
            </div>

            <CardComponent
                data={currentCard}
                language={language}
                onNext={handleNext}
                onPrev={currentIndex > 0 ? handlePrev : null}
            />
        </div>
    );
};

export default LessonController;

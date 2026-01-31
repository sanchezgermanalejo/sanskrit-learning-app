import React from 'react';
import LevelNode from './LevelNode';
import { pathData } from '../data/pathData';

const PathMap = ({ onLevelSelect, levels, language }) => {
    const activeLevels = levels || pathData;

    // SVG Path generation
    const renderConnections = () => {
        // We need to work with percentages, but SVG lines need to flow between centers.
        // For simplicity in this responsive view, we'll draw lines between the center points (percent coordinates)
        // We'll map the percent coords to the SVG viewbox of 100x100

        let pathString = "";

        activeLevels.forEach((level, index) => {
            if (index === 0) return;
            const prev = activeLevels[index - 1];

            // Starting point
            if (index === 1) {
                pathString += `M ${prev.position.x} ${prev.position.y} `;
            }

            // Quadratic bezier curve for smoother path
            // Simple control point strategy: midpoint + offset
            const cpX = (prev.position.x + level.position.x) / 2 + (index % 2 === 0 ? 20 : -20);
            const cpY = (prev.position.y + level.position.y) / 2;

            pathString += `Q ${cpX} ${cpY}, ${level.position.x} ${level.position.y} `;
        });

        return (
            <svg style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 1,
                pointerEvents: 'none'
            }} viewBox="0 0 100 100" preserveAspectRatio="none">
                <path
                    d={pathString}
                    fill="none"
                    stroke="var(--glass-border)"
                    strokeWidth="1.5"
                    strokeDasharray="4"
                />
                <path
                    d={pathString}
                    fill="none"
                    stroke="var(--color-accent-gold)"
                    strokeWidth="0.5"
                    opacity="0.5"
                />
            </svg>
        );
    };

    return (
        <div className="container" style={{
            position: 'relative',
            height: '150vh', // Make it long to scroll
            paddingTop: '150px' // Space for header
        }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{ color: 'var(--color-accent-gold)' }}>Your Path</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>The journey to enlightenment</p>
            </div>

            <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '600px',
                height: '1000px', // Fixed height for the path track
                margin: '0 auto'
            }}>
                {renderConnections()}

                {activeLevels.map(level => (
                    <LevelNode
                        key={level.id}
                        level={level}
                        onClick={onLevelSelect}
                        language={language}
                    />
                ))}
            </div>
        </div>
    );
};

export default PathMap;

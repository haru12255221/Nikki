import React from 'react';

interface MoodIconProps {
    mood: string;
    size?: number;
}

export const MoodIcon: React.FC<MoodIconProps> = ({ mood, size = 24 }) => {
    const icons: Record<string, React.ReactElement> = {
        '😊': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Happy face */}
                <circle cx="50" cy="50" r="45" fill="#FFE5B4" stroke="#FF9C6E" strokeWidth="3" strokeLinecap="round" />
                {/* Eyes */}
                <circle cx="35" cy="42" r="4" fill="#FF9C6E" />
                <circle cx="65" cy="42" r="4" fill="#FF9C6E" />
                {/* Smile */}
                <path d="M 30 55 Q 50 70 70 55" stroke="#FF9C6E" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
        ),
        '😐': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Neutral face */}
                <circle cx="50" cy="50" r="45" fill="#E8E8E8" stroke="#9E9E9E" strokeWidth="3" strokeLinecap="round" />
                {/* Eyes */}
                <circle cx="35" cy="42" r="4" fill="#9E9E9E" />
                <circle cx="65" cy="42" r="4" fill="#9E9E9E" />
                {/* Straight mouth */}
                <line x1="35" y1="60" x2="65" y2="60" stroke="#9E9E9E" strokeWidth="3" strokeLinecap="round" />
            </svg>
        ),
        '😢': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Sad face */}
                <circle cx="50" cy="50" r="45" fill="#B4D7FF" stroke="#5BA3FF" strokeWidth="3" strokeLinecap="round" />
                {/* Eyes */}
                <circle cx="35" cy="42" r="4" fill="#5BA3FF" />
                <circle cx="65" cy="42" r="4" fill="#5BA3FF" />
                {/* Tear */}
                <circle cx="70" cy="50" r="3" fill="#5BA3FF" opacity="0.7" />
                {/* Sad mouth */}
                <path d="M 30 65 Q 50 50 70 65" stroke="#5BA3FF" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
        ),
        '😡': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Angry face */}
                <circle cx="50" cy="50" r="45" fill="#FFB4B4" stroke="#FF6B6B" strokeWidth="3" strokeLinecap="round" />
                {/* Angry eyebrows */}
                <line x1="25" y1="35" x2="42" y2="40" stroke="#FF6B6B" strokeWidth="3" strokeLinecap="round" />
                <line x1="75" y1="35" x2="58" y2="40" stroke="#FF6B6B" strokeWidth="3" strokeLinecap="round" />
                {/* Eyes */}
                <circle cx="35" cy="45" r="4" fill="#FF6B6B" />
                <circle cx="65" cy="45" r="4" fill="#FF6B6B" />
                {/* Frown */}
                <path d="M 30 65 Q 50 55 70 65" stroke="#FF6B6B" strokeWidth="3" strokeLinecap="round" fill="none" />
            </svg>
        ),
        '😴': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Sleepy face */}
                <circle cx="50" cy="50" r="45" fill="#E5D4FF" stroke="#B19CD9" strokeWidth="3" strokeLinecap="round" />
                {/* Closed eyes */}
                <line x1="28" y1="42" x2="42" y2="42" stroke="#B19CD9" strokeWidth="3" strokeLinecap="round" />
                <line x1="58" y1="42" x2="72" y2="42" stroke="#B19CD9" strokeWidth="3" strokeLinecap="round" />
                {/* Sleepy mouth */}
                <ellipse cx="50" cy="62" rx="8" ry="5" fill="#B19CD9" opacity="0.6" />
                {/* Zzz */}
                <text x="72" y="25" fill="#B19CD9" fontSize="12" fontFamily="Arial">Z</text>
                <text x="78" y="20" fill="#B19CD9" fontSize="10" fontFamily="Arial">z</text>
            </svg>
        ),
        '🎉': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Party popper */}
                <path d="M 40 70 L 50 40 L 60 70 Z" fill="#FFD700" stroke="#FFA500" strokeWidth="2" />
                <rect x="45" y="65" width="10" height="25" fill="#FFA500" stroke="#FF8C00" strokeWidth="2" />
                {/* Confetti */}
                <circle cx="25" cy="30" r="3" fill="#FF6B9D" />
                <circle cx="75" cy="25" r="3" fill="#4ECDC4" />
                <rect x="30" y="20" width="4" height="4" fill="#FFE66D" transform="rotate(45 32 22)" />
                <rect x="65" y="35" width="4" height="4" fill="#FF6B9D" transform="rotate(30 67 37)" />
                <circle cx="20" cy="50" r="2" fill="#95E1D3" />
                <circle cx="80" cy="45" r="2" fill="#FFE66D" />
                {/* Streamers */}
                <path d="M 35 15 Q 30 25 32 35" stroke="#4ECDC4" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M 70 18 Q 75 28 72 38" stroke="#FF6B9D" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
        ),
        '❤️': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Heart */}
                <path
                    d="M 50 85 C 45 80 20 60 20 40 C 20 25 30 20 40 25 C 45 28 50 35 50 35 C 50 35 55 28 60 25 C 70 20 80 25 80 40 C 80 60 55 80 50 85 Z"
                    fill="#FFB4C8"
                    stroke="#FF6B9D"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* Shine effect */}
                <circle cx="40" cy="35" r="5" fill="#FFE5EE" opacity="0.7" />
            </svg>
        ),
        '🌟': (
            <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Star */}
                <path
                    d="M 50 15 L 58 42 L 85 42 L 63 58 L 71 85 L 50 68 L 29 85 L 37 58 L 15 42 L 42 42 Z"
                    fill="#FFE66D"
                    stroke="#FFD93D"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* Sparkles */}
                <circle cx="25" cy="25" r="2" fill="#FFE66D" />
                <circle cx="75" cy="30" r="2" fill="#FFD93D" />
                <circle cx="20" cy="70" r="2" fill="#FFE66D" />
                <circle cx="80" cy="75" r="2" fill="#FFD93D" />
            </svg>
        ),
    };

    return icons[mood] || icons['😊'];
};

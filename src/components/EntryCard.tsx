import React from 'react';
import { format } from 'date-fns';
import { Mic, Image as ImageIcon } from 'lucide-react';
import type { DiaryEntry } from '../db';
import { MoodIcon } from './MoodIcon';
import { useNavigate } from 'react-router-dom';

interface EntryCardProps {
    entry: DiaryEntry;
}

export const EntryCard: React.FC<EntryCardProps> = ({ entry }) => {
    const navigate = useNavigate();

    return (
        <div
            className="card card-interactive"
            onClick={() => navigate(`/entry/${entry.id}`)}
            style={{
                cursor: 'pointer',
                marginBottom: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
            }}
        >
            {/* Date and Mood */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', fontWeight: '600' }}>
                    {format(new Date(entry.date), 'yyyy年MM月dd日')}
                </span>
                {entry.mood && <MoodIcon mood={entry.mood} size={24} />}
            </div>

            {/* Content preview */}
            {entry.content && (
                <p
                    style={{
                        fontSize: '1rem',
                        color: 'var(--color-text)',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {entry.content}
                </p>
            )}

            {/* Tags */}
            {entry.tags.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {entry.tags.map((tag) => (
                        <span key={tag} className="tag" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                            #{tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Media indicators */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {entry.audioUrl && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-primary)', fontSize: '0.8rem' }}>
                        <Mic size={14} />
                        <span>Voice</span>
                    </div>
                )}
                {entry.imageUrls.length > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-secondary)', fontSize: '0.8rem' }}>
                        <ImageIcon size={14} />
                        <span>{entry.imageUrls.length} photo{entry.imageUrls.length > 1 ? 's' : ''}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

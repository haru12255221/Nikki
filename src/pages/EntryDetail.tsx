import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db, type DiaryEntry } from '../db';
import { ArrowLeft, Edit, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

export const EntryDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [entry, setEntry] = useState<DiaryEntry | undefined>();

    useEffect(() => {
        if (id) {
            db.entries.get(id).then(setEntry);
        }
    }, [id]);

    const handleDelete = async () => {
        if (confirm('この日記を削除しますか？')) {
            await db.entries.delete(id!);
            navigate('/');
        }
    };

    if (!entry) {
        return (
            <div className="container" style={{ textAlign: 'center', paddingTop: '60px' }}>
                <p style={{ color: 'var(--color-text-light)' }}>読み込み中...</p>
            </div>
        );
    }

    return (
        <div className="container">
            {/* Header */}
            <header
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px',
                }}
            >
                <button className="btn-icon" onClick={() => navigate('/')}>
                    <ArrowLeft size={24} />
                </button>
                <h2 style={{ fontSize: '1.2rem', color: 'var(--color-text)' }}>
                    日記
                </h2>
                <button
                    className="btn-icon"
                    onClick={() => navigate(`/entry/${id}/edit`)}
                    style={{ color: 'var(--color-primary)' }}
                >
                    <Edit size={24} />
                </button>
            </header>

            {/* Content Card */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Date and Mood */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '2px solid var(--color-border)',
                    paddingBottom: '16px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CalendarIcon size={18} color="var(--color-text-light)" />
                        <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-text)' }}>
                            {format(new Date(entry.date), 'yyyy年MM月dd日')}
                        </span>
                    </div>
                    {entry.mood && (
                        <span style={{ fontSize: '2.5rem' }}>{entry.mood}</span>
                    )}
                </div>

                {/* Audio Player */}
                {entry.audioUrl && (
                    <div>
                        <label style={{
                            fontSize: '0.9rem',
                            color: 'var(--color-text-light)',
                            marginBottom: '12px',
                            display: 'block',
                            fontWeight: '600'
                        }}>
                            🎙️ 音声メモ
                        </label>
                        <audio
                            controls
                            src={entry.audioUrl}
                            style={{
                                width: '100%',
                                borderRadius: 'var(--radius-md)',
                                outline: 'none',
                            }}
                        />
                    </div>
                )}

                {/* Video Player */}
                {entry.videoUrl && (
                    <div>
                        <label style={{
                            fontSize: '0.9rem',
                            color: 'var(--color-text-light)',
                            marginBottom: '12px',
                            display: 'block',
                            fontWeight: '600'
                        }}>
                            👋 今日の挨拶（動画）
                        </label>
                        <div style={{
                            width: '100%',
                            maxWidth: '400px',
                            aspectRatio: '9/16',
                            background: '#000',
                            borderRadius: 'var(--radius-lg)',
                            overflow: 'hidden',
                            margin: '0 auto',
                        }}>
                            <video
                                src={entry.videoUrl}
                                controls
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                )}

                {/* Image Gallery */}
                {entry.imageUrls.length > 0 && (
                    <div>
                        <label style={{
                            fontSize: '0.9rem',
                            color: 'var(--color-text-light)',
                            marginBottom: '12px',
                            display: 'block',
                            fontWeight: '600'
                        }}>
                            📸 写真
                        </label>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: entry.imageUrls.length === 1 ? '1fr' : 'repeat(auto-fill, minmax(200px, 1fr))',
                            gap: '12px'
                        }}>
                            {entry.imageUrls.map((url, index) => (
                                <img
                                    key={index}
                                    src={url}
                                    alt={`Photo ${index + 1}`}
                                    style={{
                                        width: '100%',
                                        height: entry.imageUrls.length === 1 ? 'auto' : '200px',
                                        objectFit: 'cover',
                                        borderRadius: 'var(--radius-md)',
                                        boxShadow: 'var(--shadow-sm)',
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => window.open(url, '_blank')}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Content */}
                {entry.content && (
                    <div>
                        <label style={{
                            fontSize: '0.9rem',
                            color: 'var(--color-text-light)',
                            marginBottom: '12px',
                            display: 'block',
                            fontWeight: '600'
                        }}>
                            ✍️ 内容
                        </label>
                        <p style={{
                            fontSize: '1.05rem',
                            lineHeight: '1.8',
                            color: 'var(--color-text)',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word'
                        }}>
                            {entry.content}
                        </p>
                    </div>
                )}

                {/* Tags */}
                {entry.tags.length > 0 && (
                    <div>
                        <label style={{
                            fontSize: '0.9rem',
                            color: 'var(--color-text-light)',
                            marginBottom: '12px',
                            display: 'block',
                            fontWeight: '600'
                        }}>
                            🏷️ タグ
                        </label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {entry.tags.map((tag) => (
                                <span key={tag} className="tag">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Delete Button */}
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
                <button
                    onClick={handleDelete}
                    style={{
                        padding: '12px 24px',
                        borderRadius: 'var(--radius-full)',
                        background: 'transparent',
                        color: '#ff6b6b',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        border: '2px solid #ff6b6b'
                    }}
                >
                    <Trash2 size={18} />
                    削除
                </button>
            </div>
        </div>
    );
};

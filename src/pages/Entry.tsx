import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { db } from '../db';
import { VoiceRecorder } from '../components/VoiceRecorder';
import { ImageUploader } from '../components/ImageUploader';
import { TagInput } from '../components/TagInput';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

export const Entry: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const isNew = id === 'new';

    const [date, setDate] = useState(searchParams.get('date') || format(new Date(), 'yyyy-MM-dd'));
    const [content, setContent] = useState('');
    const [mood, setMood] = useState('😊');
    const [tags, setTags] = useState<string[]>([]);
    const [audioUrl, setAudioUrl] = useState<string | undefined>(undefined);
    const [imageUrls, setImageUrls] = useState<string[]>([]);

    useEffect(() => {
        if (!isNew && id) {
            db.entries.get(id).then((entry) => {
                if (entry) {
                    setDate(entry.date);
                    setContent(entry.content);
                    setMood(entry.mood || '😊');
                    setTags(entry.tags);
                    setAudioUrl(entry.audioUrl);
                    setImageUrls(entry.imageUrls);
                }
            });
        }
    }, [id, isNew]);

    const handleSave = async () => {
        const entryData = {
            date,
            content,
            mood,
            tags,
            audioUrl,
            imageUrls,
            updatedAt: Date.now(),
        };

        if (isNew) {
            await db.entries.add({
                id: uuidv4(),
                ...entryData,
                createdAt: Date.now(),
            } as any);
        } else {
            await db.entries.update(id!, entryData);
        }
        navigate('/');
    };

    const handleDelete = async () => {
        if (confirm('この日記を削除しますか？')) {
            await db.entries.delete(id!);
            navigate('/');
        }
    };

    const moods = ['😊', '😐', '😢', '😡', '😴', '🎉', '❤️', '🌟'];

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
                    {isNew ? '新しい日記' : '日記を編集'}
                </h2>
                {!isNew ? (
                    <button className="btn-icon" onClick={handleDelete} style={{ color: '#ff6b6b' }}>
                        <Trash2 size={24} />
                    </button>
                ) : (
                    <div style={{ width: 48 }} />
                )}
            </header>

            {/* Entry Form */}
            <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Date & Mood */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={{
                            fontSize: '1rem',
                            color: 'var(--color-text)',
                            background: 'var(--color-border)',
                            padding: '10px 14px',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '600',
                        }}
                    />
                    <select
                        value={mood}
                        onChange={(e) => setMood(e.target.value)}
                        style={{
                            fontSize: '1.8rem',
                            border: 'none',
                            background: 'transparent',
                            cursor: 'pointer',
                        }}
                    >
                        {moods.map((m) => (
                            <option key={m} value={m}>
                                {m}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Voice Recorder */}
                <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '8px', display: 'block' }}>
                        🎙️ 音声メモ
                    </label>
                    <VoiceRecorder audioUrl={audioUrl} onRecordingChange={setAudioUrl} />
                </div>

                {/* Images */}
                <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '8px', display: 'block' }}>
                        📸 写真
                    </label>
                    <ImageUploader images={imageUrls} onChange={setImageUrls} />
                </div>

                {/* Tags */}
                <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '8px', display: 'block' }}>
                        🏷️ タグ
                    </label>
                    <TagInput tags={tags} onChange={setTags} />
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '8px', display: 'block' }}>
                        ✍️ 内容
                    </label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="今日はどんな一日でしたか？"
                        style={{
                            flex: 1,
                            width: '100%',
                            resize: 'none',
                            fontSize: '1rem',
                            lineHeight: '1.6',
                            minHeight: '150px',
                            background: 'transparent',
                            padding: '12px',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                        }}
                    />
                </div>
            </div>

            {/* Save Button */}
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
                <button onClick={handleSave} className="btn btn-primary" style={{ width: '100%', maxWidth: '400px' }}>
                    <Save size={20} style={{ marginRight: '8px' }} />
                    保存
                </button>
            </div>
        </div>
    );
};

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { db } from '../db';
import { VoiceRecorder } from '../components/VoiceRecorder';
import { VideoRecorder } from '../components/VideoRecorder';
import { ImageUploader } from '../components/ImageUploader';
import { TagInput } from '../components/TagInput';
import { MoodIcon } from '../components/MoodIcon';
import { CustomDatePicker } from '../components/CustomDatePicker';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

export const EntryEdit: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const isNew = !id || id === 'new';

    const [date, setDate] = useState(searchParams.get('date') || format(new Date(), 'yyyy-MM-dd'));
    const [content, setContent] = useState('');
    const [mood, setMood] = useState('😊');
    const [tags, setTags] = useState<string[]>([]);
    const [audioUrl, setAudioUrl] = useState<string | undefined>(undefined);
    const [videoUrl, setVideoUrl] = useState<string | undefined>(undefined);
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
                    setVideoUrl(entry.videoUrl);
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
            videoUrl,
            imageUrls,
            updatedAt: Date.now(),
        };

        if (isNew) {
            const newId = uuidv4();
            await db.entries.add({
                id: newId,
                ...entryData,
                createdAt: Date.now(),
            } as any);
            navigate(`/entry/${newId}`);
        } else {
            await db.entries.update(id!, entryData);
            navigate(`/entry/${id}`);
        }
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
                <button className="btn-icon" onClick={() => navigate(-1)}>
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
                {/* Date */}
                <div>
                    <CustomDatePicker value={date} onChange={setDate} />
                </div>

                {/* Mood Selector */}
                <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '8px', display: 'block' }}>
                        気分
                    </label>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '12px'
                    }}>
                        {moods.map((m) => (
                            <button
                                key={m}
                                type="button"
                                onClick={() => setMood(m)}
                                style={{
                                    padding: '12px',
                                    borderRadius: 'var(--radius-md)',
                                    background: mood === m ? 'var(--color-primary)' : 'var(--color-border)',
                                    border: mood === m ? '2px solid var(--color-primary)' : '2px solid transparent',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    opacity: mood === m ? 1 : 0.6,
                                }}
                            >
                                <MoodIcon mood={m} size={32} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Voice Recorder */}
                <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '8px', display: 'block' }}>
                        🎙️ 音声メモ
                    </label>
                    <VoiceRecorder audioUrl={audioUrl} onRecordingChange={setAudioUrl} />
                </div>

                {/* Video Greeting */}
                <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '8px', display: 'block' }}>
                        👋 今日の挨拶（動画）
                    </label>
                    <VideoRecorder videoUrl={videoUrl} onRecordingChange={setVideoUrl} />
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

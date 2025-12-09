import React, { useState, useRef } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';

interface VoiceRecorderProps {
    audioUrl?: string;
    onRecordingChange: (audioUrl: string | undefined) => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ audioUrl, onRecordingChange }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<number | null>(null);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                const reader = new FileReader();
                reader.onloadend = () => {
                    onRecordingChange(reader.result as string);
                };
                reader.readAsDataURL(blob);

                stream.getTracks().forEach(track => track.stop());
                if (timerRef.current) {
                    clearInterval(timerRef.current);
                }
                setRecordingTime(0);
            };

            mediaRecorder.start();
            setIsRecording(true);

            // Start timer
            timerRef.current = window.setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);

        } catch (err) {
            console.error('Error accessing microphone:', err);
            alert('マイクへのアクセスが拒否されました。\nブラウザの設定でマイクの使用を許可してください。');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const handleDelete = () => {
        onRecordingChange(undefined);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (audioUrl) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'var(--color-border)',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
            }}>
                <audio src={audioUrl} controls style={{ flex: 1, height: '32px' }} />
                <button
                    onClick={handleDelete}
                    className="btn-icon"
                    style={{ background: 'var(--color-primary)', color: 'white', flexShrink: 0 }}
                >
                    <Trash2 size={16} />
                </button>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            {!isRecording ? (
                <button
                    onClick={startRecording}
                    style={{
                        background: 'var(--color-primary)',
                        color: 'white',
                        borderRadius: '50%',
                        width: '64px',
                        height: '64px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 'var(--shadow-lg)',
                    }}
                >
                    <Mic size={28} />
                </button>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                        color: 'var(--color-primary)',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <span className="pulse" style={{
                            width: '8px',
                            height: '8px',
                            background: 'var(--color-primary)',
                            borderRadius: '50%',
                            display: 'inline-block'
                        }}></span>
                        {formatTime(recordingTime)}
                    </div>
                    <button
                        onClick={stopRecording}
                        style={{
                            background: '#ff6b6b',
                            color: 'white',
                            borderRadius: '50%',
                            width: '64px',
                            height: '64px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'var(--shadow-lg)',
                        }}
                    >
                        <Square size={24} fill="white" />
                    </button>
                </div>
            )}
        </div>
    );
};

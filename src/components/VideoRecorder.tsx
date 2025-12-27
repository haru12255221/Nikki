import React, { useState, useRef, useEffect } from 'react';
import { Square, Trash2, Camera, Eye, EyeOff } from 'lucide-react';

interface VideoRecorderProps {
    videoUrl?: string;
    onRecordingChange: (videoUrl: string | undefined) => void;
}

export const VideoRecorder: React.FC<VideoRecorderProps> = ({ videoUrl, onRecordingChange }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [showPreview, setShowPreview] = useState(true);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const chunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<number | null>(null);

    // Sync stream to video element whenever they change
    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream, showPreview]);

    // Initial camera setup for preview
    useEffect(() => {
        return () => {
            // Cleanup stream on unmount
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [stream]);

    const startCamera = async (): Promise<MediaStream | null> => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', aspectRatio: 9 / 16 }, // Portrait mode preference
                audio: true
            });
            setStream(mediaStream);
            // The useEffect will handle setting srcObject once the video element is rendered
            return mediaStream; // ←取得したstreamを返す！
        } catch (err) {
            console.error('Error accessing camera:', err);
            alert('カメラへのアクセスが拒否されました。\nブラウザの設定でカメラとマイクの使用を許可してください。');
            return null;
        }
    };


    const startRecording = async () => {
        // カメラがまだ起動していない場合は起動する
        let currentStream = stream;
        if (!currentStream) {
            const newStream = await startCamera();
            if (!newStream) return; // カメラ起動に失敗したら終了
            currentStream = newStream; // ←取得したstreamを直接使う！
        }

        // streamが取得できなかった場合は終了
        if (!currentStream) return;

        const mediaRecorder = new MediaRecorder(currentStream);
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                chunksRef.current.push(e.data);
            }
        };

        mediaRecorder.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: 'video/webm' });
            const reader = new FileReader();
            reader.onloadend = () => {
                onRecordingChange(reader.result as string);

                // MediaRecorderから直接streamを取得して停止
                const streamToStop = mediaRecorder.stream;
                if (streamToStop) {
                    streamToStop.getTracks().forEach(track => track.stop());
                }
                setStream(null);
                if (videoRef.current) {
                    videoRef.current.srcObject = null;
                }
            };
            reader.readAsDataURL(blob);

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

    if (videoUrl) {
        return (
            <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '400px',
                aspectRatio: '9/16',
                background: '#000',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                margin: '0 auto',
            }}>
                <video
                    src={videoUrl}
                    controls
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                    onClick={handleDelete}
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '36px',
                        height: '36px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        zIndex: 10,
                    }}
                >
                    <Trash2 size={20} />
                </button>
            </div>
        );
    }

    return (
        <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '9/16',
                background: '#1a1a1a',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                {!stream && !isRecording ? (
                    <div style={{ color: '#666', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <Camera size={48} />
                        <span style={{ fontSize: '0.9rem' }}>カメラを起動して挨拶を記録</span>
                    </div>
                ) : (
                    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                        <video
                            ref={videoRef}
                            autoPlay
                            muted
                            playsInline
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transform: 'scaleX(-1)', // Mirror effect
                                visibility: showPreview ? 'visible' : 'hidden'
                            }}
                        />
                        {!showPreview && (
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#666',
                                background: '#1a1a1a'
                            }}>
                                <EyeOff size={48} />
                            </div>
                        )}

                        {/* Preview Toggle Button */}
                        <button
                            onClick={() => setShowPreview(!showPreview)}
                            style={{
                                position: 'absolute',
                                top: '10px',
                                right: '10px',
                                background: 'rgba(0,0,0,0.5)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '36px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                zIndex: 10,
                            }}
                            title={showPreview ? "プレビューを非表示" : "プレビューを表示"}
                        >
                            {showPreview ? <Eye size={20} /> : <EyeOff size={20} />}
                        </button>
                    </div>
                )}

                {isRecording && (
                    <div style={{
                        position: 'absolute',
                        top: '20px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'rgba(255, 0, 0, 0.7)',
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        <div className="pulse" style={{ width: 8, height: 8, background: 'white', borderRadius: '50%' }} />
                        {formatTime(recordingTime)}
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
                {!isRecording ? (
                    <button
                        onClick={startRecording}
                        style={{
                            background: '#ff6b6b',
                            color: 'white',
                            borderRadius: '50%',
                            width: '72px',
                            height: '72px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'var(--shadow-lg)',
                            border: '4px solid white',
                            transition: 'all 0.2s',
                        }}
                    >
                        {/* 録画開始ボタン（四角い白いアイコン） */}
                        <div style={{ width: '24px', height: '24px', background: 'white', borderRadius: '4px' }} />
                    </button>
                ) : (
                    <button
                        onClick={stopRecording}
                        style={{
                            background: '#ff6b6b',
                            color: 'white',
                            borderRadius: '50%',
                            width: '72px',
                            height: '72px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'var(--shadow-lg)',
                            border: '4px solid white',
                        }}
                    >
                        <Square size={24} fill="white" />
                    </button>
                )}
            </div>
        </div>
    );
};

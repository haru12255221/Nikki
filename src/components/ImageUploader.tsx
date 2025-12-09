import React, { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';

interface ImageUploaderProps {
    images: string[]; // Array of data URLs
    onChange: (images: string[]) => void;
    maxImages?: number;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
    images,
    onChange,
    maxImages = 5
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        const newImages: string[] = [];

        for (const file of files) {
            if (images.length + newImages.length >= maxImages) break;

            const reader = new FileReader();
            const dataUrl = await new Promise<string>((resolve) => {
                reader.onload = () => resolve(reader.result as string);
                reader.readAsDataURL(file);
            });

            newImages.push(dataUrl);
        }

        onChange([...images, ...newImages]);

        // Reset input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleRemoveImage = (index: number) => {
        onChange(images.filter((_, i) => i !== index));
    };

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            {images.map((imageUrl, index) => (
                <div
                    key={index}
                    style={{
                        position: 'relative',
                        width: '80px',
                        height: '80px',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-sm)',
                    }}
                >
                    <img
                        src={imageUrl}
                        alt={`Attachment ${index + 1}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <button
                        onClick={() => handleRemoveImage(index)}
                        style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            background: 'rgba(0,0,0,0.6)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '24px',
                            height: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                        }}
                    >
                        <X size={14} />
                    </button>
                </div>
            ))}

            {images.length < maxImages && (
                <div>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                    />
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '12px',
                            background: 'var(--color-border)',
                            border: '2px dashed var(--color-text-light)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = 'var(--color-accent)';
                            e.currentTarget.style.borderColor = 'var(--color-primary)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = 'var(--color-border)';
                            e.currentTarget.style.borderColor = 'var(--color-text-light)';
                        }}
                    >
                        <ImagePlus size={24} color="var(--color-text-light)" />
                        <span style={{ fontSize: '0.7rem', color: 'var(--color-text-light)' }}>Add</span>
                    </button>
                </div>
            )}
        </div>
    );
};

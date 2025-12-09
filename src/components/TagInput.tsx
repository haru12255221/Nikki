import React, { useState, useRef, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';

interface TagInputProps {
    tags: string[];
    onChange: (tags: string[]) => void;
    placeholder?: string;
}

export const TagInput: React.FC<TagInputProps> = ({
    tags,
    onChange,
    placeholder = 'Add a tag...'
}) => {
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && inputValue.trim()) {
            e.preventDefault();
            const newTag = inputValue.trim().replace(/^#/, '');
            if (newTag && !tags.includes(newTag)) {
                onChange([...tags, newTag]);
            }
            setInputValue('');
        } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
            onChange(tags.slice(0, -1));
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        onChange(tags.filter(tag => tag !== tagToRemove));
    };

    return (
        <div
            style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                alignItems: 'center',
                padding: '8px',
                background: 'var(--color-border)',
                borderRadius: 'var(--radius-md)',
                minHeight: '44px',
            }}
            onClick={() => inputRef.current?.focus()}
        >
            {tags.map((tag) => (
                <span key={tag} className="tag" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    #{tag}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveTag(tag);
                        }}
                        style={{
                            background: 'transparent',
                            padding: '2px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <X size={14} />
                    </button>
                </span>
            ))}

            <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={tags.length === 0 ? placeholder : ''}
                style={{
                    flex: 1,
                    minWidth: '120px',
                    padding: '6px',
                    fontSize: '0.9rem',
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                }}
            />
        </div>
    );
};

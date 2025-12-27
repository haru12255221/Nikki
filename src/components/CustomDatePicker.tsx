import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { format, addMonths, subMonths } from 'date-fns';
import { ja } from 'date-fns/locale';
import { Calendar as CalendarIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Calendar } from './Calendar';

interface CustomDatePickerProps {
    value: string; // YYYY-MM-DD format
    onChange: (date: string) => void;
}

export const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(new Date(value + 'T00:00:00'));

    const dateObj = new Date(value + 'T00:00:00');
    const formattedDate = format(dateObj, 'yyyy年MM月dd日 (E)', { locale: ja });

    const handleDateSelect = (date: string) => {
        onChange(date);
        setIsOpen(false);
    };

    const handlePrevMonth = () => {
        setCurrentMonth(prev => subMonths(prev, 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(prev => addMonths(prev, 1));
    };

    return (
        <>
            {/* Trigger button */}
            <div
                onClick={() => setIsOpen(true)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 18px',
                    background: 'var(--color-card)',
                    border: '2px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: 'var(--color-text)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: 'var(--shadow-sm)',
                    whiteSpace: 'nowrap',
                }}
            >
                <CalendarIcon size={20} color="var(--color-primary)" />
                <span>{formattedDate}</span>
            </div>

            {/* Modal */}
            {isOpen && createPortal(
                <div
                    onClick={() => setIsOpen(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999, // Ensure it's on top
                        padding: '20px',
                    }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: 'var(--color-card)',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-lg)',
                            maxWidth: '500px',
                            width: '100%',
                            maxHeight: '90vh',
                            overflow: 'auto',
                        }}
                    >
                        {/* Header */}
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '20px',
                                borderBottom: '2px solid var(--color-border)',
                            }}
                        >
                            <button
                                onClick={handlePrevMonth}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '8px',
                                    borderRadius: 'var(--radius-sm)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    color: 'var(--color-text)',
                                }}
                            >
                                <ChevronLeft size={24} />
                            </button>

                            <h3
                                style={{
                                    margin: 0,
                                    fontSize: '1.2rem',
                                    fontWeight: 'bold',
                                    color: 'var(--color-text)',
                                }}
                            >
                                {format(currentMonth, 'yyyy年 M月', { locale: ja })}
                            </h3>

                            <button
                                onClick={handleNextMonth}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '8px',
                                    borderRadius: 'var(--radius-sm)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    color: 'var(--color-text)',
                                }}
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>

                        {/* Calendar */}
                        <Calendar
                            currentMonth={currentMonth}
                            entries={[]} // Empty array since this is just for date selection
                            onDateSelect={handleDateSelect}
                            selectedDate={value}
                        />

                        {/* Close button */}
                        <div
                            style={{
                                padding: '16px',
                                borderTop: '2px solid var(--color-border)',
                                display: 'flex',
                                justifyContent: 'flex-end',
                            }}
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '10px 16px',
                                    background: 'var(--color-secondary)',
                                    border: 'none',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--color-text)',
                                    cursor: 'pointer',
                                    fontSize: '0.95rem',
                                    fontWeight: '600',
                                }}
                            >
                                <X size={18} />
                                閉じる
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

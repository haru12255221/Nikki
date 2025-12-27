import React from 'react';
import { format, startOfMonth, eachDayOfInterval, isSameMonth, isSameDay, startOfWeek, addDays } from 'date-fns';
import type { DiaryEntry } from '../db';
import { MoodIcon } from './MoodIcon';

interface CalendarProps {
    currentMonth: Date;
    entries: DiaryEntry[];
    onDateSelect: (date: string) => void;
    selectedDate?: string;
}

export const Calendar: React.FC<CalendarProps> = ({ currentMonth, entries, onDateSelect, selectedDate }) => {
    const monthStart = startOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart);

    const days = eachDayOfInterval({
        start: calendarStart,
        end: addDays(calendarStart, 41)
    });

    // Group entries by date
    const entriesByDate = entries.reduce((acc, entry) => {
        acc[entry.date] = entry;
        return acc;
    }, {} as Record<string, DiaryEntry>);

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div style={{ padding: '12px' }}>
            {/* Weekday headers */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '8px',
                marginBottom: '8px'
            }}>
                {weekDays.map(day => (
                    <div
                        key={day}
                        style={{
                            textAlign: 'center',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            color: 'var(--color-text-light)'
                        }}
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar days */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '8px'
            }}>
                {days.map(day => {
                    const dateStr = format(day, 'yyyy-MM-dd');
                    const entry = entriesByDate[dateStr];
                    const isCurrentMonth = isSameMonth(day, currentMonth);
                    const isSelected = selectedDate === dateStr;
                    const isToday = isSameDay(day, new Date());

                    return (
                        <button
                            key={dateStr}
                            onClick={() => onDateSelect(dateStr)}
                            style={{
                                padding: '8px',
                                borderRadius: 'var(--radius-sm)',
                                background: isSelected
                                    ? 'var(--color-primary)'
                                    : isToday
                                        ? 'var(--color-accent)'
                                        : entry
                                            ? 'var(--color-border)'
                                            : 'transparent',
                                color: isSelected
                                    ? 'white'
                                    : isCurrentMonth
                                        ? 'var(--color-text)'
                                        : 'var(--color-text-light)',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: entry ? 'bold' : 'normal',
                                position: 'relative',
                                transition: 'none',
                                opacity: isCurrentMonth ? 1 : 0.3,
                            }}
                        >
                            {!entry && format(day, 'd')}
                            {entry && entry.mood && (
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                }}>
                                    <MoodIcon mood={entry.mood} size={28} />
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

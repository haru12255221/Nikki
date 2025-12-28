import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Calendar } from '../components/Calendar';
import { EntryCard } from '../components/EntryCard';
import { CalendarDays, List, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { format, addMonths, subMonths } from 'date-fns';

export const Home: React.FC = () => {
    // Initialize viewMode from localStorage, fallback to 'calendar'
    const [viewMode, setViewMode] = useState<'calendar' | 'list'>(() => {
        const saved = localStorage.getItem('nikki_view_mode');
        return (saved === 'calendar' || saved === 'list') ? saved : 'calendar';
    });
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<string | undefined>();

    const entries = useLiveQuery(() => db.entries.orderBy('date').reverse().toArray());
    const navigate = useNavigate();

    // Handler to update view mode and save to localStorage
    const handleViewModeChange = (mode: 'calendar' | 'list') => {
        setViewMode(mode);
        localStorage.setItem('nikki_view_mode', mode);
    };

    const handleDateSelect = (date: string) => {
        setSelectedDate(date);
        // Check if entry exists for this date
        const existingEntry = entries?.find(e => e.date === date);
        if (existingEntry) {
            navigate(`/entry/${existingEntry.id}`);
        } else {
            navigate(`/entry/new?date=${date}`);
        }
    };

    const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
    const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

    return (
        <div className="container">
            {/* Header */}
            <header style={{ marginBottom: '20px', textAlign: 'center' }}>
                <h1 style={{ color: 'var(--color-primary)', fontSize: '2rem', marginBottom: '8px' }}>
                    My Diary
                </h1>

                {/* View Toggle */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    <button
                        onClick={() => handleViewModeChange('calendar')}
                        className={viewMode === 'calendar' ? 'btn-primary' : 'btn-secondary'}
                        style={{
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-full)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '0.85rem',
                        }}
                    >
                        <CalendarDays size={16} />
                        Calendar
                    </button>
                    <button
                        onClick={() => handleViewModeChange('list')}
                        className={viewMode === 'list' ? 'btn-primary' : 'btn-secondary'}
                        style={{
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-full)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '0.85rem',
                        }}
                    >
                        <List size={16} />
                        List
                    </button>
                </div>
            </header>

            {/* Content */}
            <div style={{ flex: 1, marginBottom: '80px' }}>
                {viewMode === 'calendar' ? (
                    <div className="card">
                        {/* Month Navigation */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '16px',
                            padding: '8px 0'
                        }}>
                            <button onClick={handlePrevMonth} className="btn-icon">
                                <ChevronLeft size={20} />
                            </button>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                                {format(currentMonth, 'yyyy年MM月')}
                            </h2>
                            <button onClick={handleNextMonth} className="btn-icon">
                                <ChevronRight size={20} />
                            </button>
                        </div>

                        <Calendar
                            currentMonth={currentMonth}
                            entries={entries || []}
                            onDateSelect={handleDateSelect}
                            selectedDate={selectedDate}
                        />
                    </div>
                ) : (
                    <>
                        {entries?.map((entry) => (
                            <EntryCard key={entry.id} entry={entry} />
                        ))}
                        {entries?.length === 0 && (
                            <div style={{ textAlign: 'center', color: 'var(--color-text-light)', marginTop: '60px' }}>
                                <p style={{ fontSize: '1.1rem' }}>まだ日記がありません</p>
                                <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>下の「+」ボタンで始めましょう！</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Floating Action Button */}
            <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000 }}>
                <button
                    onClick={() => navigate('/entry/new')}
                    style={{
                        background: 'var(--color-primary)',
                        color: 'white',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 'var(--shadow-lg)',
                    }}
                >
                    <Plus size={32} />
                </button>
            </div>
        </div>
    );
};

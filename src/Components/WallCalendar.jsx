import React, { useState, useEffect } from 'react';
import CalendarHero, { THEMES } from './CalendarHero';
import CalendarGrid from './CalendarGrid';
import Sidebar from './Sidebar';
import '../styles/Calendar.css';

const WallCalendar = () => {
    // 1. STATE MANAGEMENT
    // Initializing to April 2026 as per your project requirement
    const [viewDate, setViewDate] = useState(new Date(2026, 3));
    const [range, setRange] = useState({ start: null, end: null });
    const [notes, setNotes] = useState(() => {
        // Satisfies the persistence requirement using localStorage
        const saved = localStorage.getItem('calendar-notes');
        return saved ? JSON.parse(saved) : {};
    });

    // 2. PERFORMANCE: IMAGE PRELOADING
    // This effect downloads adjacent month images so they swap instantly
    useEffect(() => {
        const preloadAdjacentMonths = () => {
            const current = viewDate.getMonth();
            const next = (current + 1) % 12;
            const prev = (current - 1 + 12) % 12;

            [next, prev].forEach(m => {
                const img = new Image();
                img.src = THEMES[m];
            });
        };

        preloadAdjacentMonths();
    }, [viewDate]);

    // 3. PERSISTENCE: SAVE NOTES TO LOCALSTORAGE
    useEffect(() => {
        localStorage.setItem('calendar-notes', JSON.stringify(notes));
    }, [notes]);

    // 4. EVENT HANDLERS
    const handleDayClick = (day) => {
        const clicked = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);

        // Logic for Day Range Selection
        if (!range.start || range.end) {
            setRange({ start: clicked, end: null });
        } else {
            if (clicked < range.start) {
                setRange({ start: clicked, end: range.start });
            } else {
                setRange({ ...range, end: clicked });
            }
        }
    };

    const addNote = (text) => {
        if (!range.start || !text.trim()) return;
        const dateKey = range.start.toDateString();
        setNotes(prev => ({
            ...prev,
            [dateKey]: [...(prev[dateKey] || []), text.trim()]
        }));
    };

    const changeMonth = (offset) => {
        // Safe month navigation logic
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1));
    };

    // 5. RENDER
    return (
        <div className="cal-root">
            <div className="cal-card">
                {/* Pass state and handlers to sub-components */}
                <CalendarHero
                    year={viewDate.getFullYear()}
                    month={viewDate.getMonth()}
                    onPrev={() => changeMonth(-1)}
                    onNext={() => changeMonth(1)}
                />

                <div className="cal-body">
                    <div className="cal-main">
                        <CalendarGrid
                            viewDate={viewDate}
                            range={range}
                            onDayClick={handleDayClick}
                        />
                    </div>

                    <Sidebar
                        range={range}
                        notes={notes}
                        onAddNote={addNote}
                    />
                </div>
            </div>
        </div>
    );
};

export default WallCalendar;
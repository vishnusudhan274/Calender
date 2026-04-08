import React from 'react';
import { HOLIDAYS } from '../constants/calendarData';

const CalendarGrid = ({ viewDate, range, onDayClick }) => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    // 1. Day Labels Array
    //const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const getStatus = (day) => {
        const d = new Date(year, month, day);
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        let classes = [];
        if (HOLIDAYS[dateStr]) classes.push('holiday');

        if (!range.start) return classes.join(' ');

        if (d.getTime() === range.start.getTime()) classes.push('range-start');
        if (range.end && d.getTime() === range.end.getTime()) classes.push('range-end');
        if (range.end && d > range.start && d < range.end) classes.push('in-range');

        return classes.join(' ');
    };

    const cells = [];
    for (let i = 0; i < firstDay; i++) {
        cells.push({ d: prevMonthDays - firstDay + 1 + i, cur: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
        cells.push({ d, cur: true });
    }
    while (cells.length % 7 !== 0) {
        cells.push({ d: cells.length % 7, cur: false });
    }

    // src/Components/CalendarGrid.jsx
    return (
        <div className="calendar-grid-container">
            {/* DAY LABELS ROW */}
            <div className="days-header-row">
                <div>SUN</div>
                <div>MON</div>
                <div>TUE</div>
                <div>WED</div>
                <div>THU</div>
                <div>FRI</div>
                <div>SAT</div>
            </div>

            {/* DATE NUMBERS GRID */}
            <div className="days-numbers-grid">
                {cells.map((cell, i) => (
                    <div
                        key={i}
                        className={`day-cell ${!cell.cur ? 'other-month' : ''} ${cell.cur ? getStatus(cell.d) : ''}`}
                        onClick={() => cell.cur && onDayClick(cell.d)}
                    >
                        {cell.d}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalendarGrid;